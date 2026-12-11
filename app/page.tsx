import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Tools from "@/components/home/Tools";
// import Industries from "@/components/home/Industries";
import WhyRiMax from "@/components/home/WhyRiMax";
import HowWeWork from "@/components/home/HowWeWork";
import ContactCTA from "@/components/home/ContactCTA";

/* Tells Google that www.rimaxtech.com is the official home page,
   even when the site is opened on getrimaxtech.com */
export const metadata: Metadata = {
    alternates: {
        canonical: "/",
    },
};

export default function Home() {
    return (
        /* div, not main: app/layout.tsx already wraps every page in <main> */
        <div className="min-h-screen">

            {/* Hero */}
            <Hero />

            {/* About */}
            <About />

            {/* Services */}
            <Services />

            {/* Tools we work in */}
            <Tools />

            {/* Industries - Temporarily Hidden */}
            {/* <Industries /> */}

            {/* Why RiMax */}
            <WhyRiMax />

            {/* Our Process */}
            <HowWeWork />

            {/* Contact */}
            <ContactCTA />

        </div>
    );
}