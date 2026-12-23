import Link from "next/link";
import {
    ArrowRight,
    FileCheck,
    KeyRound,
    LockKeyhole,
    ShieldCheck,
    UserCheck,
} from "lucide-react";

/* ==================================
   TRUST BAND
   Bold blue "your data is safe" box shown in the middle of
   every service page. Change the wording here once and all
   service pages update. Links to /trust-and-security.
   Colours use fixed [#hex] values so dark mode keeps it blue.
================================== */

const points = [
    {
        icon: KeyRound,
        title: "Your tools, your accounts",
        text: "Each person gets their own login inside your systems.",
    },
    {
        icon: FileCheck,
        title: "NDA before day one",
        text: "Signed with every client, and our team signs confidentiality agreements.",
    },
    {
        icon: UserCheck,
        title: "Checked, trained people",
        text: "Background checks and data-safety training for everyone.",
    },
    {
        icon: LockKeyhole,
        title: "Access removed same day",
        text: "When work ends or someone leaves.",
    },
];

export default function TrustBand() {
    return (
        <section className="px-4 py-14 sm:py-16 lg:px-6">
            <div
                className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[28px] px-6 py-10 text-[#ffffff] shadow-[0_20px_50px_rgba(29,78,216,0.28)] sm:px-10 lg:grid-cols-[1fr_1.25fr] lg:px-12 lg:py-12"
                style={{
                    background:
                        "linear-gradient(120deg, #0b1f5c 0%, #1d4ed8 60%, #2563eb 100%)",
                }}
            >
                {/* Soft glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)" }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(96,165,250,0.25), transparent 70%)" }}
                />

                {/* LEFT */}
                <div className="relative z-10">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.14)]">
                        <ShieldCheck size={34} aria-hidden="true" />
                    </div>

                    <p className="text-sm font-extrabold uppercase tracking-[3px] text-[#bfdbfe]">
                        Trust &amp; Security
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#ffffff] sm:text-4xl">
                        Your data stays yours. Always.
                    </h2>

                    <p className="mt-4 max-w-md leading-7 text-[#dbeafe]">
                        We work inside your tools with your rules, so your
                        customers&apos; information never leaves your hands.
                    </p>

                    <Link
                        href="/trust-and-security"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#ffffff] px-6 py-3.5 font-bold text-[#1d4ed8] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eff6ff]"
                    >
                        See how we protect your data
                        <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>

                {/* RIGHT: 4 tiles */}
                <div className="relative z-10 grid gap-4 sm:grid-cols-2">
                    {points.map((point) => {
                        const Icon = point.icon;

                        return (
                            <div
                                key={point.title}
                                className="rounded-2xl border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.09)] p-5 transition hover:bg-[rgba(255,255,255,0.14)]"
                            >
                                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffffff] text-[#1d4ed8]">
                                    <Icon size={22} aria-hidden="true" />
                                </div>

                                <h3 className="font-bold text-[#ffffff]">
                                    {point.title}
                                </h3>

                                <p className="mt-1.5 text-sm leading-6 text-[#dbeafe]">
                                    {point.text}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
