import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/common/ScrollToTop";
import FixedWatermark from "@/components/common/FixedWatermark";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

/* The live site redirects rimaxtech.com -> www.rimaxtech.com,
   so all absolute URLs use the www address. */
const SITE_URL = "https://www.rimaxtech.com";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),

    title: {
        default: "RiMax Technologies | Customer Support & Business Solutions",
        template: "%s | RiMax Technologies",
    },

    description:
        "Outsourced customer support, live chat, email, business operations, social media and digital marketing teams for growing businesses, from RiMax.",

    keywords: [
        "RiMax Technologies",
        "Customer Support",
        "Live Chat Support",
        "Email Support",
        "Business Operations Support",
        "Social Media Management",
        "Digital Marketing Support",
        "Customer Service Outsourcing",
        "Business Process Outsourcing",
        "BPO Services",
        "E-commerce Customer Support",
        "D2C Customer Support",
        "Business Support Services",
    ],

    authors: [
        {
            name: "RiMax Technologies",
        },
    ],

    creator: "RiMax Technologies",
    publisher: "RiMax Technologies",

    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/logos/rimax-app-icon.svg", type: "image/svg+xml" },
        ],
        apple: "/apple-touch-icon.png",
    },

    openGraph: {
        title: "RiMax Technologies | Customer Support & Business Solutions",
        description:
            "Helping businesses grow through dependable customer support, business operations, social media management, and digital marketing support.",
        url: SITE_URL,
        siteName: "RiMax Technologies",
        locale: "en_US",
        type: "website",
        /* The preview image comes automatically from app/opengraph-image.tsx */
    },

    twitter: {
        card: "summary_large_image",
        title: "RiMax Technologies | Customer Support & Business Solutions",
        description:
            "Professional customer support, business operations, social media management, and digital marketing support for growing businesses.",
    },
};

const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RiMax Technologies",
    legalName: "RiMax Tech Global Solutions Pvt Ltd",
    identifier: {
        "@type": "PropertyValue",
        propertyID: "CIN",
        value: "U82200AP2026PTC130381",
    },
    foundingDate: "2026-12-31",
    url: SITE_URL,
    logo: `${SITE_URL}/logos/rimax-icon-512.png`,
    email: "contact@rimaxtech.com",
    sameAs: ["https://www.linkedin.com/company/rimax-technologies/"],
    address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
    },
    contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@rimaxtech.com",
        areaServed: ["US", "GB", "NL", "AU", "AE"],
        availableLanguage: ["English", "Hindi", "Telugu"],
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
        <head>
            {/* Apply saved light/dark choice before the page paints (no flash).
                First visit: follow the visitor's device setting. */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`,
                }}
            />
        </head>
        <body className="min-h-full flex flex-col">
        {/* Business details for Google (name, logo, contact) */}
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        {/* Big faint RiMax logo that stays still while the page scrolls */}
        <FixedWatermark />

        <Navbar />

        <main className="flex-1">
            {children}
        </main>

        <Footer />

        <ScrollToTop />

        {/* Privacy-friendly visitor stats (no cookies). View in Vercel -> Analytics */}
        <Analytics />
        </body>
        </html>
    );
}