import { NextResponse } from "next/server";
import { Resend } from "resend";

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
            name,
            company,
            email,
            phone,
            country,
            service,
            otherService,
            message,
        } = body;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof company !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof country !== "string" ||
            typeof service !== "string" ||
            typeof message !== "string" ||
            name.trim().length < 3 ||
            company.trim().length < 2 ||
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

        const safe = {
            name: escapeHtml(name.trim()),
            company: escapeHtml(company.trim()),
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

        // Send enquiry to RiMax business email
        const { data, error } = await resend.emails.send({
            from: "RiMax Website <notifications@rimaxtech.com>",

            to: ["contact@rimaxtech.com"],

            replyTo: singleLine(email),

            subject: `New Website Enquiry - ${singleLine(company)}`,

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

        if (error) {
            console.error("Resend error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Unable to send your enquiry.",
                },
                { status: 500 }
            );
        }

        console.log("RiMax enquiry accepted by Resend:", data?.id);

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