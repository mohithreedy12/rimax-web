import Link from "next/link";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
        "How RiMax Technologies collects, uses and protects the personal information you share through our website and contact form.",
});

/* ==================================
   PRIVACY POLICY
   Update LAST_UPDATED whenever you change this page.
================================== */

const LAST_UPDATED = "22 December 2026";
const CONTACT_EMAIL = "contact@rimaxtech.com";

const sections = [
    {
        title: "1. Who we are",
        body: [
            "RiMax Technologies is a brand of RiMax Tech Global Solutions Pvt Ltd, a company registered in India (\"RiMax\", \"we\", \"us\"). We provide customer support, business operations and digital marketing services. We are based in Hyderabad, India, and work with businesses in the USA, UK, Netherlands, Australia and the Middle East.",
            `If you have any questions about this policy or your information, email us at ${CONTACT_EMAIL}.`,
        ],
    },
    {
        title: "2. Information we collect",
        body: [
            "When you submit our contact form, we collect the details you enter: your full name, company name, work email address, contact number, country, the service you are interested in, and your message.",
            "When you visit our website, we collect basic, anonymous usage information such as the pages viewed, the referring website, your general country, and your device and browser type. This is collected without cookies and cannot be used to identify you personally.",
            "We do not knowingly collect information from anyone under 18, and we do not ask for sensitive information such as financial, health or government ID details through our website.",
        ],
    },
    {
        title: "3. How we use your information",
        body: [
            "We use the information from the contact form only to reply to your enquiry, discuss our services with you, and prepare a proposal if you ask for one.",
            "We use anonymous usage information to understand how visitors use the website and to improve it.",
            "We do not sell, rent or trade your personal information, and we do not use it for automated decision-making.",
        ],
    },
    {
        title: "4. Legal basis (UK and EU visitors)",
        body: [
            "We process your contact details on the basis of our legitimate interest in responding to business enquiries you send us, and, where relevant, to take steps at your request before entering into a contract.",
        ],
    },
    {
        title: "5. Who we share information with",
        body: [
            "We use a small number of trusted service providers to run our website and handle enquiries:",
        ],
        list: [
            "Vercel - hosts our website and provides privacy-friendly visitor statistics.",
            "Resend - delivers contact form submissions to our business inbox.",
            "Google Workspace - hosts our business email.",
        ],
        after: [
            "These providers process information on our behalf and only as needed to provide their services. Some of them store data outside your country, including in the United States. We may also disclose information if required by law.",
        ],
    },
    {
        title: "6. How long we keep your information",
        body: [
            "We keep enquiry details for as long as needed to respond to you and manage any business relationship that follows. If we do not start working together, we delete enquiry details within 24 months unless you ask us to delete them sooner.",
        ],
    },
    {
        title: "7. Your rights",
        body: [
            "Depending on where you live, you may have the right to access the personal information we hold about you, correct it, ask us to delete it, object to or restrict how we use it, and receive a copy of it.",
            `To make a request, email ${CONTACT_EMAIL}. We will respond within 30 days. If you are in the UK or EU, you also have the right to complain to your local data protection authority.`,
        ],
    },
    {
        title: "8. Security",
        body: [
            "Our website is served over an encrypted (HTTPS) connection, and access to enquiry information is limited to the people who need it to respond to you. No method of transmission or storage is completely secure, but we take reasonable steps to protect your information.",
        ],
    },
    {
        title: "9. Cookies",
        body: [
            "Our website does not use advertising or tracking cookies. Our visitor statistics work without cookies.",
        ],
    },
    {
        title: "10. Changes to this policy",
        body: [
            "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
        ],
    },
];

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-white">

            {/* HEADER */}

            <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-white">
                <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">

                    <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-700">
                        Legal
                    </p>

                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Privacy Policy
                    </h1>

                    <p className="mt-4 text-gray-600">
                        Last updated: {LAST_UPDATED}
                    </p>

                </div>
            </section>

            {/* CONTENT */}

            <section className="mx-auto max-w-3xl px-6 py-12 sm:py-14">

                <p className="mb-10 text-lg leading-8 text-gray-700">
                    This policy explains what personal information RiMax
                    Technologies collects through this website, how we use
                    it, and the choices you have.
                </p>

                <div className="space-y-10">

                    {sections.map((section) => (

                        <div key={section.title}>

                            <h2 className="mb-4 text-2xl font-bold text-gray-900">
                                {section.title}
                            </h2>

                            <div className="space-y-4 leading-8 text-gray-700">

                                {section.body.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}

                                {section.list && (
                                    <ul className="list-disc space-y-2 pl-6">
                                        {section.list.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                )}

                                {section.after?.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}

                            </div>

                        </div>

                    ))}

                </div>

                <div className="mt-12 rounded-2xl bg-blue-50 p-6">
                    <p className="leading-7 text-gray-700">
                        Questions about your privacy? Email{" "}
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-semibold text-blue-700 hover:underline"
                        >
                            {CONTACT_EMAIL}
                        </a>{" "}
                        or{" "}
                        <Link
                            href="/#contact"
                            className="font-semibold text-blue-700 hover:underline"
                        >
                            use our contact form
                        </Link>
                        .
                    </p>
                </div>

            </section>

        </div>
    );
}