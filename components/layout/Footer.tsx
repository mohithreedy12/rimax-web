"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CIN, LEGAL_NAME, REGISTERED_OFFICE } from "@/lib/company";
import {
    Mail,
    MapPin,
    ArrowRight,
} from "lucide-react";

/* ==========================================
   QUICK LINKS
========================================== */

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },

    // Temporarily hidden until RiMax expands
    // { label: "Industries", href: "/industries" },

    /* These two sections now live on the About page */
    { label: "Why RiMax", href: "/about#why-rimax" },
    { label: "Our Process", href: "/about#process" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];

/* ==========================================
   SERVICES
========================================== */

const services = [
    {
        label: "Live Chat Support",
        href: "/services/live-chat-support",
    },
    {
        label: "Email Support",
        href: "/services/email-support",
    },
    {
        label: "Customer Support",
        href: "/services/customer-support",
    },
    {
        label: "Business Operations Support",
        href: "/services/business-operations",
    },
    {
        label: "Social Media Management",
        href: "/services/social-media-management",
    },
    {
        label: "Digital Marketing Support",
        href: "/services/digital-marketing",
    },
];

/* ==========================================
   FOOTER COMPONENT
========================================== */

export default function Footer() {
    const pathname = usePathname();

    /* Clicking a link to the page you're already on scrolls back to the top
       (same behaviour as the navbar) */
    const scrollTopIfSamePage = (href: string) => {
        if (pathname === href) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer className="bg-slate-950 text-white">

            {/* MAIN FOOTER */}

            {/* Brand on the left, then Quick Links and Services with equal space
                between them, so the footer looks balanced */}
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:flex-row md:flex-wrap md:justify-between lg:flex-nowrap">

                {/* COMPANY */}

                <div className="md:w-full lg:w-auto lg:max-w-sm">

                    <Link href="/" onClick={() => scrollTopIfSamePage("/")} className="inline-block" aria-label="RiMax home">

                        <Image
                            src="/logos/rimax-logo-dark.svg"
                            alt="RiMax"
                            width={141}
                            height={56}
                            unoptimized
                            className="mb-4 h-12 w-auto"
                        />

                    </Link>

                    {/* One short line - the full story is on the About page */}
                    <p className="mb-5 max-w-sm text-sm leading-6 text-gray-400">
                        Customer support, operations and marketing teams
                        for growing businesses.
                    </p>

                    {/* The RiMax promise - the story behind the name */}
                    <p className="mb-5 max-w-sm border-l-2 border-[#3b82f6] pl-3 text-sm italic leading-6 text-[#bfdbfe]">
                        Some names carry a story. Ours carries a promise.
                    </p>

                    {/* CONTACT DETAILS */}

                    <div className="space-y-2.5">

                        <div className="flex items-center gap-3">

                            <Mail
                                size={18}
                                className="shrink-0 text-blue-400"
                            />

                            <a
                                href="mailto:contact@rimaxtech.com"
                                className="text-sm text-gray-300 transition hover:text-white"
                            >
                                contact@rimaxtech.com
                            </a>

                        </div>

                        <div className="flex items-center gap-3">

                            <MapPin
                                size={18}
                                className="shrink-0 text-blue-400"
                            />

                            <span className="text-sm text-gray-300">
                                Hyderabad, India
                            </span>

                        </div>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/company/rimax-technologies/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="RiMax Technologies on LinkedIn (opens in a new tab)"
                            className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-700 px-3.5 py-1.5 text-sm text-gray-300 transition hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                            </svg>
                            Follow us on LinkedIn
                        </a>

                    </div>

                </div>

                {/* QUICK LINKS */}

                <div>

                    <h3 className="mb-4 text-base font-bold">
                        Quick Links
                    </h3>

                    <ul className="grid grid-flow-col grid-cols-[auto_auto] grid-rows-3 gap-x-10 gap-y-2.5">

                        {quickLinks.map((link) => (
                            <li key={link.label}>

                                <Link
                                    href={link.href}
                                    onClick={() => scrollTopIfSamePage(link.href)}
                                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
                                >

                                    <ArrowRight
                                        size={15}
                                        className="text-blue-400 transition group-hover:translate-x-1"
                                    />

                                    {link.label}

                                </Link>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* SERVICES */}

                <div>

                    <h3 className="mb-4 text-base font-bold">
                        Our Services
                    </h3>

                    <ul className="grid grid-flow-col grid-cols-[auto_auto] grid-rows-3 gap-x-10 gap-y-2.5">

                        {services.map((service) => (
                            <li key={service.label}>

                                <Link
                                    href={service.href}
                                    onClick={() => scrollTopIfSamePage(service.href)}
                                    className="group flex items-start gap-2 text-sm text-gray-400 transition hover:text-white"
                                >

                                    <ArrowRight
                                        size={15}
                                        className="mt-0.5 shrink-0 text-blue-400 transition group-hover:translate-x-1"
                                    />

                                    <span>
                                        {service.label}
                                    </span>

                                </Link>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* ==================================
                    INDUSTRIES - TEMPORARILY HIDDEN

                    Restore this section when
                    RiMax launches industry pages.
                ================================== */}

                {/*
                <div>
                    <h3 className="mb-4 text-base font-bold">
                        Industries
                    </h3>

                    <ul className="space-y-4 text-gray-400">
                        <li>Healthcare</li>
                        <li>E-Commerce</li>
                        <li>Banking</li>
                        <li>SaaS</li>
                        <li>Logistics</li>
                    </ul>
                </div>
                */}

            </div>

            {/* BOTTOM FOOTER - extra bottom space on phones so the round "back to top" button doesn't cover the text */}

            <div className="border-t border-slate-800">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 pt-5 pb-24 text-center md:flex-row md:py-5 md:text-left">

                    <div className="flex flex-col items-center gap-2 text-sm text-gray-400 md:flex-row md:gap-4">

                        <div>
                            <p>
                                © {new Date().getFullYear()} RiMax Technologies, a brand of{" "}
                                {LEGAL_NAME}. All rights reserved.
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                CIN {CIN} · Registered office: {REGISTERED_OFFICE}
                            </p>
                        </div>

                        <span className="hidden text-slate-700 md:inline" aria-hidden="true">
                            |
                        </span>

                        <Link
                            href="/privacy-policy"
                            onClick={() => scrollTopIfSamePage("/privacy-policy")}
                            className="transition hover:text-white hover:underline"
                        >
                            Privacy Policy
                        </Link>

                        <span className="hidden text-slate-700 md:inline" aria-hidden="true">
                            |
                        </span>

                        <Link
                            href="/trust-and-security"
                            onClick={() => scrollTopIfSamePage("/trust-and-security")}
                            className="transition hover:text-white hover:underline"
                        >
                            Trust &amp; Security
                        </Link>

                        <span className="hidden text-slate-700 md:inline" aria-hidden="true">
                            |
                        </span>

                        <Link
                            href="/terms"
                            onClick={() => scrollTopIfSamePage("/terms")}
                            className="transition hover:text-white hover:underline"
                        >
                            Terms
                        </Link>

                        <span className="hidden text-slate-700 md:inline" aria-hidden="true">
                            |
                        </span>

                        <Link
                            href="/cookie-policy"
                            onClick={() => scrollTopIfSamePage("/cookie-policy")}
                            className="transition hover:text-white hover:underline"
                        >
                            Cookies
                        </Link>

                    </div>


                </div>

            </div>

        </footer>
    );
}