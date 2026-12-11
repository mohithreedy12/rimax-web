import type { Metadata } from "next";

import Services from "@/components/home/Services";
import Tools from "@/components/home/Tools";
import CtaBand from "@/components/common/CtaBand";
import { pageMetadata } from "@/lib/seo";

/* ==================================
   SERVICES PAGE  ->  www.rimaxtech.com/services
   The 6 service detail pages (/services/live-chat-support etc.)
   stay where they are; the cards here link to them.
================================== */

export const metadata: Metadata = pageMetadata({
    path: "/services",
    title: "Our Services",
    description:
        "Outsourced live chat, email and customer support, business operations, social media management and digital marketing support from RiMax.",
});

export default function ServicesPage() {
    return (
        <div className="min-h-screen">
            {/* All 6 services */}
            <Services />

            {/* Tools we work in */}
            <Tools />

            {/* Send visitors to the contact page */}
            <CtaBand
                title="Not sure which service fits?"
                text="Tell us about your business and we'll recommend the right mix of support, with no obligation."
            />
        </div>
    );
}