import LegalPage, { type LegalSection } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CIN, LEGAL_NAME, OPERATIONS_OFFICE, REGISTERED_OFFICE } from "@/lib/company";

export const metadata = pageMetadata({
    path: "/erp-app-privacy",
    title: "RiMax ERP App - Privacy Policy",
    description:
        "How the RiMax ERP staff app (web and Android) collects, uses and protects the information of RiMax employees.",
});

/* ==================================
   RiMax ERP APP - PRIVACY POLICY (staff app: erp.rimaxtech.com + Play Store app)
   This is the link given to Google Play. Update LAST_UPDATED whenever you change it.
   Only write things here that are true for the ERP.
================================== */

const LAST_UPDATED = "1 January 2027";
const CONTACT_EMAIL = "contact@rimaxtech.com";

const sections: LegalSection[] = [
    {
        title: "1. About this app",
        body: [
            "RiMax ERP is the internal staff app of RiMax Tech Global Solutions Pvt Ltd (\"RiMax\", \"we\", \"us\"), Hyderabad, India. It is available at erp.rimaxtech.com and as an Android app. It is only for RiMax employees: accounts are created by RiMax, and nobody can sign up by themselves.",
            "Employees use it for attendance, shifts, leaves, payslips, announcements and team chat. This policy explains what the app stores about you and how it is protected. Our website has a separate Privacy Policy.",
        ],
    },
    {
        title: "2. Information the app stores",
        body: ["Depending on how you use the app, it stores:"],
        list: [
            "Work profile: your name, employee code, work email, role, team, department, shift, joining date and profile photo.",
            "Personal details you or HR add: phone number, address, date of birth and emergency contact.",
            "Attendance: check-in and check-out times, breaks, and the internet address (IP address) your device used at that moment.",
            "Leaves: dates, leave type, reason and, if you upload one, a medical certificate.",
            "Payroll: salary, payslips, and your bank account and PAN for salary payments.",
            "Chat: messages, photos, voice notes and documents you send, and when messages were delivered and seen.",
            "Company items given to you, such as a laptop or headset.",
            "Notifications: if you turn on pop-up notifications, a device address from your browser or phone so we can send them.",
            "Security records: sign-ins and important actions (for example, changes to your profile or attendance) with the time and IP address.",
        ],
        after: [
            "The app does not use your location, contacts, call log or SMS. The camera and microphone are only used when you choose to send a photo or voice note in chat. We do not show ads and do not use advertising or tracking tools.",
        ],
    },
    {
        title: "3. How we use it",
        body: ["We use this information:"],
        list: [
            "To run your employment: attendance, shifts, leaves, salary and payslips",
            "To let you talk to your team and receive company announcements",
            "To send you notifications about chat messages, approvals and other updates",
            "To keep the app and your account secure, and to investigate misuse",
            "To meet our legal obligations, such as tax and labour records",
        ],
        after: ["We do not sell your information, and we do not use it for anything unrelated to your work at RiMax."],
    },
    {
        title: "4. Who can see your information",
        body: [
            "Access depends on role. You can see your own information. Your Team Lead, Manager and Department Head see what they need for your team (for example, attendance and leave). HR and Admin manage employee records. Salary and bank details are only visible to HR, Finance and the CEO (Admin cannot see them). Team chat is visible to the members of that team and its leaders; direct messages only to the two people in them.",
        ],
    },
    {
        title: "5. Service providers",
        body: ["We use a few trusted providers to run the app. They store or process data only to provide their service to us:"],
        list: [
            "Vercel - hosts the app and stores chat photos, voice notes and documents in private storage.",
            "Neon - hosts the app's database (Singapore region).",
            "Pusher - delivers chat messages instantly.",
            "Resend - sends account emails, such as password reset links.",
            "Google, Apple, Mozilla and Microsoft push services - deliver pop-up notifications to your device. Notification contents are encrypted so that only your device can read them.",
        ],
        after: [
            "Some of these providers store data outside India. Where Indian law places conditions on such transfers, we follow them. We may also share information with professional advisers or with authorities when the law requires it.",
        ],
    },
    {
        title: "6. Security",
        body: ["How your information is protected:"],
        list: [
            "All connections use encryption (HTTPS).",
            "Passwords are stored only as a one-way hash, so nobody (including RiMax) can read them.",
            "Salaries, bank account numbers and PAN are stored encrypted.",
            "Chat photos, voice notes and documents are kept in private storage and are only shown to people who are allowed to read that chat. Hidden location data is removed from photos before they are saved.",
            "Important actions are recorded in a security log.",
        ],
        after: [
            "No system is completely secure, but we take reasonable steps to protect your information. If a security incident affects your personal data, we will act quickly and notify you and the authorities where the law requires.",
        ],
    },
    {
        title: "7. How long we keep it",
        body: [
            "We keep your information while you work at RiMax. When you leave, your account is switched off. Records we must keep by law, such as salary, tax and attendance records, are kept for as long as the law requires; other information is deleted or anonymised when no longer needed.",
        ],
    },
    {
        title: "8. Your rights and deleting your data",
        body: [
            "You can see most of your information in the app (My Profile, My Attendance, My Leaves, My Payslips). To correct something, use the change request on My Profile or ask HR.",
            `To ask for a copy of your data, or to ask us to delete your account and data, email ${CONTACT_EMAIL} with "ERP data request" in the subject line, from your work email if possible. We will reply within 30 days. Some records may have to be kept by law (see section 7); we will tell you which.`,
            "Where India's Digital Personal Data Protection Act, 2023 applies, RiMax is the Data Fiduciary for this information, and you can use your rights under the Act by emailing us.",
        ],
    },
    {
        title: "9. Children",
        body: ["The app is only for RiMax employees, who are adults. It is not meant for anyone under 18."],
    },
    {
        title: "10. Changes",
        body: ["We may update this policy. The date at the top shows when it was last changed, and important changes will be announced in the app."],
    },
    {
        title: "11. Contact",
        body: [
            `${LEGAL_NAME} (CIN ${CIN}).`,
            `Registered office: ${REGISTERED_OFFICE}. Operations office: ${OPERATIONS_OFFICE}.`,
            `Email: ${CONTACT_EMAIL}`,
        ],
    },
];

export default function ErpAppPrivacyPage() {
    return (
        <LegalPage
            title="RiMax ERP App - Privacy Policy"
            lastUpdated={LAST_UPDATED}
            intro="This policy is for RiMax employees using the RiMax ERP staff app (erp.rimaxtech.com and the Android app). It explains what the app stores, who can see it, and how it is protected."
            sections={sections}
            currentPath="/erp-app-privacy"
        />
    );
}
