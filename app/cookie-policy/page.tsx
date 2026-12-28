import LegalPage, { type LegalSection } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/cookie-policy",
    title: "Cookie Policy",
    description:
        "RiMax Technologies does not use advertising or tracking cookies. Here's exactly what our website stores and why.",
});

/* ==================================
   COOKIE POLICY
   Update LAST_UPDATED whenever you change this page.
   If you ever add a tool that sets cookies (ads, chat widget,
   Google Analytics), update this page first.
================================== */

const LAST_UPDATED = "26 December 2026";

const sections: LegalSection[] = [
    {
        title: "1. The short version",
        body: [
            "Our website does not use advertising cookies, tracking cookies or cross-site tracking of any kind. That's why you don't see a cookie banner here.",
        ],
    },
    {
        title: "2. What are cookies?",
        body: [
            "Cookies are small files that a website saves in your browser. Some are needed for a site to work. Others are used to track you across websites or show you adverts. Similar technologies, such as your browser's local storage, can save information in the same way.",
        ],
    },
    {
        title: "3. Visitor statistics",
        body: [
            "We use Vercel Web Analytics to understand how many people visit our website and which pages they view. It works without cookies, does not track you across other websites, and does not identify you personally.",
        ],
    },
    {
        title: "4. Your light or dark mode choice",
        body: [
            "If you switch between light and dark mode, your browser remembers your choice using local storage (under the name \"theme\"). This stays on your device, is never sent to us, and is only used to show the website the way you like it.",
        ],
    },
    {
        title: "5. Booking a call",
        body: [
            "Our \"Book a call\" buttons open a booking page run by Google Calendar. That page is on Google's website and has its own cookies and privacy policy. Our website does not add any cookies when you click the button.",
        ],
    },
    {
        title: "6. How to control what's stored",
        body: [
            "You can clear cookies and local storage at any time in your browser settings. If you clear your theme choice, the website will simply follow your device's light or dark setting again.",
        ],
    },
    {
        title: "7. Changes to this policy",
        body: [
            "If we ever add a tool that uses cookies, we will update this page first. The date at the top of this page shows when it was last changed.",
        ],
    },
];

export default function CookiePolicyPage() {
    return (
        <LegalPage
            title="Cookie Policy"
            lastUpdated={LAST_UPDATED}
            intro="This page explains what our website stores in your browser, and why. In short: no tracking, no adverts."
            sections={sections}
            currentPath="/cookie-policy"
        />
    );
}
