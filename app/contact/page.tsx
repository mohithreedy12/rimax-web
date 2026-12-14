import type { Metadata } from "next";

import ContactCTA from "@/components/home/ContactCTA";
import { pageMetadata } from "@/lib/seo";

/* ==================================
   CONTACT PAGE  ->  www.rimaxtech.com/contact
================================== */

export const metadata: Metadata = pageMetadata({
    path: "/contact",
    title: "Contact Us",
    description:
        "Contact RiMax for a free consultation on outsourced customer support, business operations and digital marketing. Tell us what your business needs.",
});

export default function ContactPage() {
    return (
        <div className="min-h-screen">
            <ContactCTA asPage />
        </div>
    );
}