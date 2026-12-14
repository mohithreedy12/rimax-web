"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

                        <p>
                            © {new Date().getFullYear()} RiMax Technologies.
                            All Rights Reserved.
                        </p>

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

                    </div>


                </div>

            </div>

        </footer>
    );
}