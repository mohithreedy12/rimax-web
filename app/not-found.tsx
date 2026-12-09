import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Mail } from "lucide-react";

/* ==================================
   BRANDED 404 PAGE
   Shown for any URL that doesn't exist.
================================== */

export const metadata: Metadata = {
    title: "Page Not Found",
    robots: {
        index: false,
    },
};

const popularPages = [
    { href: "/services/live-chat-support", label: "Live Chat Support" },
    { href: "/services/email-support", label: "Email Support" },
    { href: "/services/customer-support", label: "Customer Support" },
    { href: "/services/business-operations", label: "Business Operations" },
    { href: "/services/social-media-management", label: "Social Media Management" },
    { href: "/services/digital-marketing", label: "Digital Marketing" },
];

export default function NotFound() {
    return (
        <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-white">
            <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">

                <p className="text-7xl font-extrabold text-blue-700 sm:text-8xl">
                    404
                </p>

                <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    This page could not be found
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-gray-600">
                    The link may be old or mistyped. Here are some helpful
                    places to continue.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-800"
                    >
                        <Home size={19} />
                        Back to Home
                    </Link>

                    <Link
                        href="/#contact"
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-blue-500 hover:text-blue-700"
                    >
                        <Mail size={19} />
                        Contact Us
                    </Link>

                </div>

                <div className="mt-14 rounded-3xl border border-gray-200 bg-white p-6 text-left shadow-sm sm:p-8">

                    <h2 className="mb-5 text-lg font-bold text-gray-900">
                        Our services
                    </h2>

                    <ul className="grid gap-3 sm:grid-cols-2">
                        {popularPages.map((page) => (
                            <li key={page.href}>
                                <Link
                                    href={page.href}
                                    className="flex items-center gap-2 text-blue-700 hover:underline"
                                >
                                    <ArrowRight size={16} />
                                    {page.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                </div>

            </div>
        </section>
    );
}