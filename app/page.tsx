import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import ServiceTiles from "@/components/home/ServiceTiles";
import HowWeStart from "@/components/home/HowWeStart";
// import Industries from "@/components/home/Industries";
import ContactCTA from "@/components/home/ContactCTA";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   HOME PAGE  ->  www.rimaxtech.com
   A short overview. Each section lives in one place only:
   Story, Why RiMax, Our Process -> /about
   Services + Tools -> /services
   Contact form -> /contact (also kept at the bottom here,
   because the hero's "Get Free Consultation" button jumps to it).
================================== */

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

            {/* Services - dark tiles */}
            <ServiceTiles />

            {/* How we start - 3 simple steps */}
            <HowWeStart />

            {/* Industries - Temporarily Hidden */}
            {/* <Industries /> */}

            {/* Trust & Security - links to /trust-and-security */}
            <TrustBand />

            {/* Contact form stays here too, so "Get Free Consultation"
                buttons on the home and service pages still work */}
            <ContactCTA />

        </div>
    );
}