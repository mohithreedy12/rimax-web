import LegalPage, { type LegalSection } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CIN, LEGAL_NAME, OPERATIONS_OFFICE, REGISTERED_OFFICE } from "@/lib/company";

export const metadata = pageMetadata({
    path: "/terms",
    title: "Terms of Service",
    description:
        "The terms for using the RiMax Technologies website.",
});

/* ==================================
   TERMS OF SERVICE (website use)
   Update LAST_UPDATED whenever you change this page.
================================== */

const LAST_UPDATED = "1 January 2027";
const CONTACT_EMAIL = "contact@rimaxtech.com";

const sections: LegalSection[] = [
    {
        title: "1. About these terms",
        body: [
            `These terms apply to your use of www.rimaxtech.com (the "website"), run by ${LEGAL_NAME} (CIN ${CIN}), which trades as RiMax Technologies ("RiMax", "we", "us"). By using the website, you agree to these terms.`,
            "Our services to clients are covered by a separate written agreement. If that agreement says something different from these terms, the agreement applies.",
        ],
    },
    {
        title: "2. Using our website",
        body: ["You agree not to:"],
        list: [
            "Use the website for anything unlawful, misleading or harmful",
            "Try to get unauthorised access to the website, its servers or any connected system",
            "Send spam, malicious code or automated requests that harm the website or slow it down",
            "Copy large parts of the website, or use our content in a way that suggests you are RiMax",
        ],
    },
    {
        title: "3. Information on the website",
        body: [
            "The website gives general information about RiMax and our services. It is not an offer or a contract. Services, scope, hours and pricing are only agreed in a written proposal or agreement.",
            "We work to keep the website accurate and up to date, but we can't promise that every detail is complete or current at all times.",
        ],
    },
    {
        title: "4. Our content and brand",
        body: [
            "The RiMax name, logo, text, graphics and design of the website belong to RiMax Tech Global Solutions Pvt Ltd or are used with permission. You may share links to our pages, but you may not copy, change or reuse our content or brand without our written permission.",
        ],
    },
    {
        title: "5. Enquiries and the contact form",
        body: [
            "When you contact us, please give accurate details so we can reply. Sending an enquiry does not create a contract. We may not respond to messages that look like spam or misuse.",
            "How we handle the details you send us is explained in our Privacy Policy.",
        ],
    },
    {
        title: "6. Links to other websites",
        body: [
            "The website links to other websites, such as LinkedIn. We don't control those websites and are not responsible for their content or how they work.",
        ],
    },
    {
        title: "7. Limitation of liability",
        body: [
            "The website is provided \"as is\". As far as the law allows, RiMax is not liable for any indirect or consequential loss, or for any loss caused by the website being unavailable, by errors on it, or by your reliance on its general information. Nothing in these terms limits any liability that cannot be limited by law.",
        ],
    },
    {
        title: "8. Governing law",
        body: [
            "These terms are governed by the laws of India, and the courts of Hyderabad, Telangana, have jurisdiction over any dispute about them.",
        ],
    },
    {
        title: "9. Changes to these terms",
        body: [
            "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Using the website after a change means you accept the updated terms.",
        ],
    },
    {
        title: "10. Contact us",
        body: [
            `${LEGAL_NAME} (RiMax Technologies). CIN: ${CIN}.`,
            `Registered office: ${REGISTERED_OFFICE}. Operations office: ${OPERATIONS_OFFICE}.`,
            `Email: ${CONTACT_EMAIL}`,
        ],
    },
];

export default function TermsPage() {
    return (
        <LegalPage
            title="Terms of Service"
            lastUpdated={LAST_UPDATED}
            intro="These terms explain the rules for using the RiMax Technologies website. Please read them before using the site."
            sections={sections}
            currentPath="/terms"
        />
    );
}
