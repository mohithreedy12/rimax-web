import LegalPage, { type LegalSection } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CIN, LEGAL_NAME, OPERATIONS_OFFICE, REGISTERED_OFFICE } from "@/lib/company";

export const metadata = pageMetadata({
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
        "How RiMax Technologies collects, uses and protects personal information, including the data we handle for our clients.",
});

/* ==================================
   PRIVACY POLICY
   Update LAST_UPDATED whenever you change this page.
   Only write things here that are true for RiMax.
================================== */

const LAST_UPDATED = "1 January 2027";
const CONTACT_EMAIL = "contact@rimaxtech.com";

const sections: LegalSection[] = [
    {
        title: "1. Who we are",
        body: [
            `RiMax Technologies is a brand of ${LEGAL_NAME}, a company registered in India (CIN ${CIN}) ("RiMax", "we", "us"), with its registered office in ${REGISTERED_OFFICE}. We provide customer support, business operations and digital marketing services from our operations office in Hyderabad, India, and work with businesses in the USA, UK, Netherlands, Australia and the Middle East.`,
            "This policy covers two things: the personal information we collect for our own business (for example, through this website), and the personal information we handle on behalf of our clients when we work for them.",
        ],
    },
    {
        title: "2. Information we collect",
        body: [
            "When you submit our contact form, we collect the details you enter: your full name, company name, work email address, contact number, country, the service you are interested in, and your message.",
            "When you email us, for example about our services or a job, we keep that email and any details or files you choose to send.",
            "When you visit our website, we collect basic, anonymous usage information such as the pages viewed, the referring website, your general country, and your device and browser type. This is collected without cookies and cannot be used to identify you personally.",
            "We do not knowingly collect information from anyone under 18, and we do not ask for sensitive information such as financial, health or government ID details through our website.",
        ],
    },
    {
        title: "3. How we use your information",
        body: ["We use the information we collect to:"],
        list: [
            "Reply to your enquiry, discuss our services and prepare a proposal if you ask for one",
            "Manage our work with clients and business partners",
            "Consider job applications you send us",
            "Understand how visitors use our website, and improve it",
            "Keep our website and systems secure, and prevent misuse",
            "Meet our legal obligations",
        ],
        after: [
            "We do not sell, rent or trade your personal information, and we do not use it for purposes that don't fit the reason you shared it with us.",
        ],
    },
    {
        title: "4. Data we handle for our clients",
        body: [
            "When we provide services to a client, such as answering their customers' messages, we handle personal information on that client's behalf. In this case, the client decides why and how the information is used, and we act only on their instructions and our written agreement with them. Under data protection laws, the client is the \"controller\" (or \"Data Fiduciary\" in India) and RiMax is the \"processor\" (or \"Data Processor\").",
            "We do this work inside the client's own tools, using individual logins that the client gives us. We don't move client data into separate systems or keep copies of it, and access is removed when the work ends.",
            "If you are a customer of one of our clients and have a question about your information, please contact that business directly. We will help them respond to you.",
            "You can read more about how we protect client data on our Trust & Security page.",
        ],
    },
    {
        title: "5. Use of AI tools",
        body: [
            "We only use AI tools on client work when the client has agreed in writing. When AI is used, a member of our team always reviews the result, and client data is only used in the tools the client has approved.",
            "We do not use AI or any automated system to make decisions about individuals that have legal or similarly significant effects.",
        ],
    },
    {
        title: "6. Legal basis (UK and EU visitors)",
        body: [
            "Where UK or EU law applies, we process your contact details on the basis of our legitimate interest in responding to business enquiries you send us, and, where relevant, to take steps at your request before entering into a contract. Where we rely on your consent, you can withdraw it at any time.",
        ],
    },
    {
        title: "7. Who we share information with",
        body: [
            "We use a small number of trusted service providers to run our website and handle enquiries:",
        ],
        list: [
            "Vercel - hosts our website and provides privacy-friendly visitor statistics.",
            "Resend - delivers contact form submissions to our business inbox.",
            "Google Workspace - hosts our business email, and Google Calendar handles meeting bookings when you book a call with us.",
        ],
        after: [
            "These providers process information on our behalf and only as needed to provide their services. We may also share information with professional advisers (such as our accountants or lawyers), or with authorities when the law requires it.",
        ],
    },
    {
        title: "8. International transfers",
        body: [
            "We are based in India, and some of our service providers store data outside your country, including in the United States. Client data stays in the client's own tools, wherever the client has chosen to host them.",
            "Where the law places conditions on sending personal information to another country, including Indian rules on transfers outside India, we follow those conditions.",
        ],
    },
    {
        title: "9. How long we keep information",
        body: [
            "We keep enquiry details for as long as needed to respond to you and manage any business relationship that follows. If we do not start working together, we delete enquiry details within 24 months unless you ask us to delete them sooner.",
            "For client work, we follow the client's instructions and our agreement with them. Because we work inside the client's tools, we don't keep copies of their data when the work ends.",
        ],
    },
    {
        title: "10. Security",
        body: [
            "Our website is served over an encrypted (HTTPS) connection, and access to personal information is limited to the people who need it. Our team members pass background checks, sign confidentiality agreements and are trained on handling data safely. No method of transmission or storage is completely secure, but we take reasonable steps to protect your information.",
            "If a security incident affects personal information, we act quickly to contain it, and we notify the people and authorities we are legally required to notify. For client data, we inform the client and follow the steps and timelines agreed in our contract with them.",
        ],
    },
    {
        title: "11. Your rights",
        body: [
            "Depending on where you live, you may have the right to access the personal information we hold about you, correct it, ask us to delete it, object to or restrict how we use it, receive a copy of it, and withdraw consent you have given.",
            `To make a request, email ${CONTACT_EMAIL}. We may need to confirm your identity first. We will respond within 30 days, or sooner if the law requires. If you are in the UK or EU, you also have the right to complain to your local data protection authority.`,
        ],
    },
    {
        title: "12. India: Digital Personal Data Protection Act, 2023",
        body: [
            "Where India's Digital Personal Data Protection Act, 2023 applies, we handle personal data in line with its requirements. When we decide why and how personal data is used (for example, website enquiries), we act as a Data Fiduciary, and you can use your rights under the Act by emailing us. When we handle data for a client, we act as a Data Processor and follow that client's instructions.",
            `For any grievance about how we handle your personal data, email ${CONTACT_EMAIL} with "Privacy" in the subject line.`,
        ],
    },
    {
        title: "13. California privacy rights",
        body: [
            "If you live in California, you may have the right to know what personal information we collect and how we use it, to ask us to correct or delete it, and not to be treated differently for using these rights.",
            "RiMax does not sell your personal information, and does not share it for cross-context behavioural advertising. To use your rights, email us.",
        ],
    },
    {
        title: "14. Cookies",
        body: [
            "Our website does not use advertising or tracking cookies, and our visitor statistics work without cookies. See our Cookie Policy for details.",
        ],
    },
    {
        title: "15. Links to other websites",
        body: [
            "Our website links to other websites, such as our LinkedIn page. Those websites have their own privacy policies, and this policy does not cover them.",
        ],
    },
    {
        title: "16. Changes to this policy",
        body: [
            "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
        ],
    },
    {
        title: "17. Contact us",
        body: [
            `${LEGAL_NAME} (RiMax Technologies). CIN: ${CIN}.`,
            `Registered office: ${REGISTERED_OFFICE}. Operations office: ${OPERATIONS_OFFICE}.`,
            `Email: ${CONTACT_EMAIL}`,
        ],
    },
];

export default function PrivacyPolicyPage() {
    return (
        <LegalPage
            title="Privacy Policy"
            lastUpdated={LAST_UPDATED}
            intro="This policy explains what personal information RiMax Technologies collects, how we use and protect it, how we handle data for our clients, and the choices you have."
            sections={sections}
            currentPath="/privacy-policy"
        />
    );
}
