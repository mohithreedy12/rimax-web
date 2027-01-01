import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowUpRight,
    BadgeCheck,
    Building2,
    FileSignature,
    KeyRound,
    Laptop,
    LockKeyhole,
    Mail,
    ShieldCheck,
    UserCheck,
} from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CIN, INCORPORATED, LEGAL_NAME, OPERATIONS_OFFICE, REGISTERED_OFFICE } from "@/lib/company";

/* ==================================
   TRUST & SECURITY  ->  www.rimaxtech.com/trust-and-security
   IMPORTANT: every line here must stay TRUE for RiMax.
   Only add a new promise once the team actually does it.
================================== */

export const metadata: Metadata = pageMetadata({
    path: "/trust-and-security",
    title: "Trust & Security",
    description:
        "How RiMax Technologies protects your systems and customer data: named logins, signed NDAs, background-checked and trained teams, approved devices and same-day access removal.",
});

/* ---------- At a glance ---------- */
const glance = [
    {
        icon: KeyRound,
        title: "Your tools, your accounts",
        text: "We work inside your own systems with named logins that you control. Your data stays where it is.",
    },
    {
        icon: FileSignature,
        title: "Signed before we start",
        text: "An NDA with you before any access, and a confidentiality agreement signed by every team member.",
    },
    {
        icon: UserCheck,
        title: "Checked, trained people",
        text: "Background checks before hiring, and data-handling and security training before client work.",
    },
    {
        icon: Laptop,
        title: "Secured devices",
        text: "Client work only on approved devices, with any shared credentials kept in a password manager.",
    },
];

/* ---------- Detailed sections ---------- */
const sections = [
    {
        title: "Your data",
        items: [
            {
                q: "Where your work is done",
                a: "Inside your own tools, such as your helpdesk, store admin, inbox or social media accounts. We don't move your customer data into separate systems or keep copies of it on our side.",
            },
            {
                q: "How we access your systems",
                a: "Each RiMax team member gets their own named login, added by you in your tools. We never share one login between people, so you can always see who did what, and remove anyone at any time.",
            },
            {
                q: "Passwords and credentials",
                a: "If a credential ever has to be shared, it goes through a password manager. Never by chat, email or text message.",
            },
            {
                q: "No downloads to personal storage",
                a: "Client and customer data stays in your tools. It is not downloaded to personal drives, phones or private email.",
            },
            {
                q: "When work ends",
                a: "When a project ends, or a team member moves off your account, their access is removed the same day.",
            },
            {
                q: "AI tools",
                a: "We only use AI tools on your work if you agree in writing. Even then, a person on our team checks everything before it reaches your customers, and your data is only used in the tools you approve.",
            },
        ],
    },
    {
        title: "Our people",
        items: [
            {
                q: "Background checks",
                a: "Every team member goes through identity and background checks before joining RiMax.",
            },
            {
                q: "Confidentiality agreements",
                a: "Everyone at RiMax signs a confidentiality agreement when they join. It covers your business information and your customers' data.",
            },
            {
                q: "Security training",
                a: "New team members are trained on handling client data safely and following your access rules before they start client work.",
            },
            {
                q: "When someone leaves",
                a: "Their access to every client system is removed the same day.",
            },
        ],
    },
    {
        title: "Office, remote work and devices",
        items: [
            {
                q: "Where our team works",
                a: "Our team works from our office in Hyderabad and remotely. The same security rules apply everywhere, whether someone is in the office or at home.",
            },
            {
                q: "Approved devices only",
                a: "Client work is done only on company-provided laptops, with screen lock and antivirus turned on.",
            },
            {
                q: "Power and internet backup",
                a: "Our office has a UPS and a generator, so work keeps going during power cuts, plus a backup internet connection if the main one goes down.",
            },
            {
                q: "Keeping you updated",
                a: "You get a weekly report and a monthly review call. For urgent issues, we reply within 1 hour during working hours, and within the same working day for everything else.",
            },
            {
                q: "If something goes wrong",
                a: "If we ever find a problem that affects your data, we tell you, help contain it and work with you to fix it, following the steps and timelines agreed in your contract.",
            },
            {
                q: "Reporting a security concern",
                a: "If you notice anything unusual, email contact@rimaxtech.com with \"Security\" in the subject line. We treat these messages as a priority.",
            },
        ],
    },
];

/* ---------- Company details ---------- */
const company = [
    { label: "Brand name", value: "RiMax Technologies" },
    { label: "Legal entity", value: LEGAL_NAME },
    { label: "CIN", value: CIN },
    { label: "Incorporated", value: `${INCORPORATED}, India` },
    { label: "Registered office", value: REGISTERED_OFFICE },
    { label: "Operations office", value: OPERATIONS_OFFICE },
    { label: "Contact", value: "contact@rimaxtech.com" },
];

export default function TrustAndSecurityPage() {
    return (
        <div className="min-h-screen">

            {/* ===== HERO ===== */}
            <section className="relative overflow-hidden bg-gray-50 px-6 py-16 sm:py-20">
                <div className="relative z-10 mx-auto max-w-4xl text-center">
                    <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg">
                        <ShieldCheck size={28} aria-hidden="true" />
                    </span>
                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        Trust &amp; Security
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Your systems and your customers&apos; data,{" "}
                        <span className="text-blue-700">protected</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                        When you give RiMax access to your helpdesk, store or
                        inbox, you&apos;re trusting us with your business. This
                        page explains exactly how we protect it.
                    </p>
                </div>
            </section>

            {/* ===== AT A GLANCE ===== */}
            <section className="bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        At a glance
                    </h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {glance.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                                        <Icon size={24} aria-hidden="true" />
                                    </span>
                                    <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-sm leading-7 text-gray-600">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ===== DETAILED SECTIONS ===== */}
            <section className="bg-gray-50 px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-5xl space-y-14">
                    {sections.map((section) => (
                        <div key={section.title}>
                            <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                                {section.title}
                            </h2>
                            <div className="grid gap-4 md:grid-cols-2">
                                {section.items.map((item) => (
                                    <div
                                        key={item.q}
                                        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                    >
                                        <h3 className="mb-2 flex items-center gap-2 font-bold text-gray-900">
                                            <LockKeyhole size={17} className="shrink-0 text-blue-700" aria-hidden="true" />
                                            {item.q}
                                        </h3>
                                        <p className="text-sm leading-7 text-gray-600">{item.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== COMPANY DETAILS + SECURITY REVIEW ===== */}
            <section className="bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">

                    <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
                        <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-gray-900">
                            <Building2 size={22} className="text-blue-700" aria-hidden="true" />
                            Company details
                        </h2>
                        <dl className="divide-y divide-gray-100">
                            {company.map((row) => (
                                <div key={row.label} className="flex justify-between gap-4 py-3 text-sm">
                                    <dt className="text-gray-500">{row.label}</dt>
                                    <dd className="text-right font-semibold text-gray-900">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="flex flex-col justify-between rounded-3xl bg-blue-700 p-7 text-white shadow-xl">
                        <div>
                            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
                                <BadgeCheck size={22} aria-hidden="true" />
                                Running a security review?
                            </h2>
                            <p className="leading-7 text-blue-100">
                                Send us your security questionnaire or any
                                questions about how we work. We&apos;ll answer
                                them and sign your NDA before any access.
                            </p>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#ffffff] px-5 py-3 font-semibold text-[#1d4ed8] transition hover:bg-[#eff6ff]"
                            >
                                Contact us
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>
                            <a
                                href="mailto:contact@rimaxtech.com?subject=Security%20review"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                            >
                                <Mail size={18} aria-hidden="true" />
                                Email us
                            </a>
                        </div>
                    </div>

                </div>

                <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-6 text-gray-500">
                    See also our{" "}
                    <Link href="/privacy-policy" className="font-semibold text-blue-700 hover:underline">
                        Privacy Policy
                    </Link>{" "}
                    for how we handle information sent through this website.
                </p>
            </section>

        </div>
    );
}