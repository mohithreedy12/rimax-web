import type { Metadata } from "next";

import About from "@/components/home/About";
import WhyRiMax from "@/components/home/WhyRiMax";
import HowWeWork from "@/components/home/HowWeWork";
import AboutFaq from "@/components/home/AboutFaq";
import Team from "@/components/home/Team";
import CtaBand from "@/components/common/CtaBand";
import { pageMetadata } from "@/lib/seo";

/* ==================================
   ABOUT PAGE  ->  www.rimaxtech.com/about
================================== */

export const metadata: Metadata = pageMetadata({
    path: "/about",
    title: "About Us",
    description:
        "Learn about RiMax, a Hyderabad-based team providing outsourced customer support, business operations and digital marketing for growing businesses.",
});

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Our story */}
            <About asPage />

            {/* Our team - right after "What Drives Us" */}
            <Team />

            {/* Why businesses choose RiMax */}
            <WhyRiMax />

            {/* How we work, step by step */}
            <HowWeWork />

            {/* Common questions */}
            <AboutFaq />

            {/* Send visitors to the contact page */}
            <CtaBand />
        </div>
    );
}