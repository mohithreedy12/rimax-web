import Link from "next/link";
import { BadgeCheck, Mail, MessageSquareHeart, Sprout, UsersRound } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/careers",
    title: "Careers",
    description:
        "Join RiMax Technologies in Hyderabad. Send your CV to hr@rimaxtech.com to work in customer support, operations and digital marketing.",
});

/* ==================================
   CAREERS  ->  www.rimaxtech.com/careers
   No job list yet: people send their CV to HR.
   When you have open roles, add them in a list here.
================================== */

const HR_EMAIL = "hr@rimaxtech.com";

const lookFor = [
    {
        icon: MessageSquareHeart,
        title: "You care about people",
        text: "You like helping customers and want every reply to be clear, kind and correct.",
    },
    {
        icon: BadgeCheck,
        title: "You're reliable",
        text: "You show up on time, follow the process and finish what you start.",
    },
    {
        icon: Sprout,
        title: "You want to learn",
        text: "Every client works differently. You enjoy learning new tools and new ways of working.",
    },
    {
        icon: UsersRound,
        title: "You work well in a team",
        text: "You ask questions, share what you know and help others when it's busy.",
    },
];

const areas = [
    "Customer support (email, chat and social messages)",
    "Business operations (orders, listings and daily admin)",
    "Social media and digital marketing",
];

export default function CareersPage() {
    return (
        <div className="min-h-screen">

            {/* HERO */}
            <section className="bg-gray-50 px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        Careers
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Grow with <span className="text-blue-700">RiMax</span>
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-gray-600">
                        We&apos;re a growing team in Hyderabad, looking after customers and
                        daily operations for businesses around the world. If you enjoy
                        helping people and doing good work, we&apos;d love to hear from you.
                    </p>
                    <p className="mt-4 text-sm font-medium text-gray-500">
                        No open roles are listed right now, but we&apos;re always happy to receive CVs.
                    </p>
                    <a
                        href={`mailto:${HR_EMAIL}?subject=Job%20application`}
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-800"
                    >
                        <Mail size={19} aria-hidden="true" />
                        Send your CV to {HR_EMAIL}
                    </a>
                </div>
            </section>

            {/* WHAT WE LOOK FOR */}
            <section className="bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-6xl">
                    <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        What we look for
                    </h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {lookFor.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                >
                                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                        <Icon size={24} aria-hidden="true" />
                                    </span>
                                    <h3 className="mb-2 font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-sm leading-7 text-gray-600">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HOW TO APPLY */}
            <section className="bg-gray-50 px-6 py-16 sm:py-20">
                <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">

                    <div className="rounded-3xl bg-white p-7 shadow-sm">
                        <h2 className="mb-5 text-2xl font-bold text-gray-900">
                            Where you could work
                        </h2>
                        <ul className="space-y-3">
                            {areas.map((area) => (
                                <li key={area} className="flex items-start gap-3 leading-7 text-gray-600">
                                    <BadgeCheck size={20} className="mt-1 shrink-0 text-blue-700" aria-hidden="true" />
                                    {area}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm leading-6 text-gray-500">
                            Our team works from our office in Hyderabad and remotely.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white p-7 shadow-sm">
                        <h2 className="mb-5 text-2xl font-bold text-gray-900">
                            How to apply
                        </h2>
                        <ol className="space-y-3 leading-7 text-gray-600">
                            <li>
                                <strong className="text-gray-900">1.</strong> Email your CV to{" "}
                                <a href={`mailto:${HR_EMAIL}`} className="font-semibold text-blue-700 hover:underline">
                                    {HR_EMAIL}
                                </a>
                                .
                            </li>
                            <li>
                                <strong className="text-gray-900">2.</strong> In the subject line, write the
                                kind of work you&apos;re interested in.
                            </li>
                            <li>
                                <strong className="text-gray-900">3.</strong> Tell us a little about yourself
                                and when you could start.
                            </li>
                        </ol>
                        <p className="mt-5 text-sm leading-6 text-gray-500">
                            Everyone who joins RiMax goes through background checks and signs a
                            confidentiality agreement, because we look after our clients&apos; data.
                            How we handle your CV is explained in our{" "}
                            <Link href="/privacy-policy" className="font-semibold text-blue-700 hover:underline">
                                Privacy Policy
                            </Link>
                            .
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
}
