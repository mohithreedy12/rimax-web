import { createHmac, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";

/* ==================================================
   SEND THE ENQUIRY TO THE ERP (as a BDA lead)
   Server-to-server only. The request is SIGNED with
   LEADS_INTAKE_SECRET (same value in the ERP project),
   so nobody else can push fake leads into the ERP.
   Env vars (this project):
     ERP_LEADS_URL       = https://<erp address>/api/leads/intake
     LEADS_INTAKE_SECRET = long random text (32+ characters)
   If they are missing, the email still goes out as before.
================================================== */

type LeadPayload = {
    intakeId: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    country: string;
    service: string;
    otherService: string;
    message: string;
};

const sendToErp = async (lead: LeadPayload): Promise<boolean> => {
    const url = process.env.ERP_LEADS_URL ?? "";
    const secret = process.env.LEADS_INTAKE_SECRET ?? "";

    if (!url.startsWith("https://") && !url.startsWith("http://localhost")) {
        console.warn("ERP_LEADS_URL is missing - lead not sent to ERP");
        return false;
    }
    if (secret.length < 32) {
        console.warn("LEADS_INTAKE_SECRET is missing or too short - lead not sent to ERP");
        return false;
    }

    const body = JSON.stringify(lead);
    const timestamp = String(Date.now());
    const signature = createHmac("sha256", secret)
        .update(`${timestamp}.${body}`)
        .digest("hex");

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-rimax-timestamp": timestamp,
                "x-rimax-signature": signature,
            },
            body,
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(8000),
        });

        if (!response.ok) {
            console.error("ERP lead intake failed with status", response.status);
            return false;
        }
        return true;
    } catch (error) {
        console.error("ERP lead intake error:", error);
        return false;
    }
};

/* ==================================================
   LIMITS & ALLOWED VALUES
================================================== */

const MAX_LENGTHS = {
    name: 100,
    company: 150,
    email: 254,
    phone: 25,
    country: 80,
    service: 60,
    otherService: 150,
    message: 5000,
};

const ALLOWED_SERVICES = [
    "Live Chat Support",
    "Email Support",
    "Customer Support",
    "Business Operations Support",
    "Social Media Management",
    "Digital Marketing Support",
    "Other",
];

/* "What is this about?" on the form. Older forms may not send it. */
const ALLOWED_ENQUIRY_TYPES = [
    "Working with RiMax",
    "Security or procurement review",
    "Something else",
];
const DEFAULT_ENQUIRY_TYPE = "Working with RiMax";

/* Company is optional on the form, but the ERP needs a value */
const NO_COMPANY = "Not provided";

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_REGEX = /^[+]?[0-9()\-\s]{7,20}$/;

/* ==================================================
   BASIC RATE LIMIT
   Max 5 enquiries per IP address every 10 minutes.
   Note: on Vercel this memory resets between server
   instances, so it slows bots down rather than being a
   hard guarantee. The honeypot below stops most bots.
================================================== */

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentRequests = new Map<string, number[]>();

const isRateLimited = (ip: string) => {
    const now = Date.now();
    const timestamps = (recentRequests.get(ip) ?? []).filter(
        (time) => now - time < RATE_WINDOW_MS
    );

    timestamps.push(now);
    recentRequests.set(ip, timestamps);

    // Keep memory small: drop old entries once the map grows
    if (recentRequests.size > 1000) {
        for (const [key, times] of recentRequests) {
            if (times.every((time) => now - time >= RATE_WINDOW_MS)) {
                recentRequests.delete(key);
            }
        }
    }

    return timestamps.length > RATE_LIMIT;
};

const badRequest = (message = "Please complete all required fields.") =>
    NextResponse.json({ success: false, message }, { status: 400 });

export async function POST(request: Request) {
    try {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            console.error("RESEND_API_KEY is missing");

            return NextResponse.json(
                { success: false, message: "Email service is not configured." },
                { status: 500 }
            );
        }

        const ip =
            request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
            request.headers.get("x-real-ip") ||
            "unknown";

        if (isRateLimited(ip)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Too many enquiries. Please try again in a few minutes.",
                },
                { status: 429 }
            );
        }

        let body: Record<string, unknown>;

        try {
            body = await request.json();
        } catch {
            return badRequest("Invalid request.");
        }

        if (!body || typeof body !== "object") {
            return badRequest("Invalid request.");
        }

        // Honeypot: a hidden field real visitors never see or fill in.
        // Bots usually fill every field. Pretend success so they move on.
        if (typeof body.rmx_hp === "string" && body.rmx_hp.trim() !== "") {
            console.warn("Contact form: honeypot triggered, enquiry ignored", {
                ip,
                email: typeof body.email === "string" ? body.email : "",
            });

            return NextResponse.json({
                success: true,
                message: "Your enquiry has been submitted successfully.",
            });
        }

        const resend = new Resend(apiKey);

        const {
            enquiryType: rawEnquiryType,
            name,
            company: rawCompany,
            email,
            phone,
            country,
            service,
            otherService,
            message,
        } = body;

        // Company is optional: treat a missing value as empty
        const company = typeof rawCompany === "string" ? rawCompany : "";

        // Enquiry type: anything unknown falls back to the default
        const enquiryType =
            typeof rawEnquiryType === "string" &&
            ALLOWED_ENQUIRY_TYPES.includes(rawEnquiryType)
                ? rawEnquiryType
                : DEFAULT_ENQUIRY_TYPE;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof country !== "string" ||
            typeof service !== "string" ||
            typeof message !== "string" ||
            name.trim().length < 3 ||
            (company.trim().length > 0 && company.trim().length < 2) ||
            !EMAIL_REGEX.test(email.trim()) ||
            !PHONE_REGEX.test(phone.trim()) ||
            !country.trim() ||
            !ALLOWED_SERVICES.includes(service) ||
            message.trim().length < 20 ||
            (service === "Other" &&
                (typeof otherService !== "string" ||
                    otherService.trim().length < 3))
        ) {
            return badRequest();
        }

        // Reject oversized values
        const tooLong =
            name.length > MAX_LENGTHS.name ||
            company.length > MAX_LENGTHS.company ||
            email.length > MAX_LENGTHS.email ||
            phone.length > MAX_LENGTHS.phone ||
            country.length > MAX_LENGTHS.country ||
            service.length > MAX_LENGTHS.service ||
            (typeof otherService === "string" &&
                otherService.length > MAX_LENGTHS.otherService) ||
            message.length > MAX_LENGTHS.message;

        if (tooLong) {
            return badRequest("One or more fields are too long.");
        }

        // Remove line breaks from values used in single-line places
        const singleLine = (value: string) =>
            value.replace(/[\r\n\t]+/g, " ").trim();

        // Escape submitted values before inserting them into HTML
        const escapeHtml = (value: string) =>
            value
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");

        const companyValue = company.trim() || NO_COMPANY;

        const safe = {
            enquiryType: escapeHtml(enquiryType),
            name: escapeHtml(name.trim()),
            company: escapeHtml(companyValue),
            email: escapeHtml(email.trim()),
            phone: escapeHtml(phone.trim()),
            country: escapeHtml(country.trim()),
            service: escapeHtml(service.trim()),
            otherService:
                typeof otherService === "string"
                    ? escapeHtml(otherService.trim())
                    : "",
            message: escapeHtml(message.trim()).replace(/\n/g, "<br />"),
        };

        // Random id for this enquiry: the ERP saves it only once, even if sent twice
        const intakeId = randomUUID();

        // Send to the ERP at the same time as the email (does not slow the visitor down)
        const erpPromise = sendToErp({
            intakeId,
            name: name.trim(),
            company: companyValue,
            email: email.trim(),
            phone: phone.trim(),
            country: country.trim(),
            service,
            otherService:
                service === "Other" && typeof otherService === "string"
                    ? otherService.trim()
                    : "",
            message:
                enquiryType === DEFAULT_ENQUIRY_TYPE
                    ? message.trim()
                    : `[${enquiryType}]\n\n${message.trim()}`.slice(0, MAX_LENGTHS.message),
        });

        // Send enquiry to RiMax business email
        const { data, error } = await resend.emails.send({
            from: "RiMax Website <notifications@rimaxtech.com>",

            to: ["contact@rimaxtech.com"],

            replyTo: singleLine(email),

            subject:
                enquiryType === DEFAULT_ENQUIRY_TYPE
                    ? `New Website Enquiry - ${singleLine(companyValue)}`
                    : `New Website Enquiry (${enquiryType}) - ${singleLine(companyValue)}`,

            html: `
                <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#1e293b;">

                    <div style="background:#1d4ed8;padding:25px;text-align:center;">
                        <h1 style="color:white;margin:0;">
                            RiMax Technologies
                        </h1>
                        <p style="color:#dbeafe;margin-top:8px;">
                            New Website Enquiry
                        </p>
                    </div>

                    <div style="padding:30px;background:#f8fafc;">

                        <h2 style="color:#0f172a;">
                            New Contact Form Submission
                        </h2>

                        <p>
                            A potential client has submitted an enquiry
                            through the RiMax Technologies website.
                        </p>

                        <table style="width:100%;border-collapse:collapse;">

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Enquiry Type</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.enquiryType}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Full Name</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.name}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Company</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.company}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Work Email</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.email}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Contact Number</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.phone}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Country</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.country}
                                </td>
                            </tr>

                            <tr>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    <strong>Service Required</strong>
                                </td>
                                <td style="padding:12px;border-bottom:1px solid #ddd;">
                                    ${safe.service}
                                </td>
                            </tr>

                            ${
                service === "Other"
                    ? `
                                    <tr>
                                        <td style="padding:12px;border-bottom:1px solid #ddd;">
                                            <strong>Other Service</strong>
                                        </td>
                                        <td style="padding:12px;border-bottom:1px solid #ddd;">
                                            ${safe.otherService}
                                        </td>
                                    </tr>
                                    `
                    : ""
            }

                        </table>

                        <div style="margin-top:25px;padding:20px;background:white;border:1px solid #e2e8f0;border-radius:10px;">

                            <h3 style="margin-top:0;color:#1d4ed8;">
                                Project Description
                            </h3>

                            <p style="line-height:1.8;">
                                ${safe.message}
                            </p>

                        </div>

                        <p style="margin-top:25px;font-size:13px;color:#64748b;">
                            This enquiry was submitted through the
                            RiMax Technologies website contact form.
                        </p>

                    </div>

                </div>
            `,
        });

        const savedInErp = await erpPromise;

        if (error) {
            console.error("Resend error:", error);

            // Email failed but the ERP has the lead: the enquiry is not lost
            if (savedInErp) {
                return NextResponse.json({
                    success: true,
                    message: "Your enquiry has been submitted successfully.",
                });
            }

            return NextResponse.json(
                {
                    success: false,
                    message: "Unable to send your enquiry.",
                },
                { status: 500 }
            );
        }

        console.log("RiMax enquiry accepted by Resend:", data?.id, "| saved in ERP:", savedInErp);

        return NextResponse.json({
            success: true,
            message: "Your enquiry has been submitted successfully.",
        });

    } catch (error) {
        console.error("Contact form error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong. Please try again.",
            },
            { status: 500 }
        );
    }
}