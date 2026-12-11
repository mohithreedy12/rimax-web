import Link from "next/link";
import { ArrowRight, PhoneCall, Settings2, Rocket } from "lucide-react";

/* ==================================
   HOW WE START (home page)
   The 3-step short version. The full step-by-step
   process stays on the About page (/about#process).
================================== */

const steps = [
    {
        icon: PhoneCall,
        title: "Free consultation",
        text: "We learn how your business works, which tools you use and what you'd like to hand over.",
    },
    {
        icon: Settings2,
        title: "Team set-up",
        text: "Your RiMax team is trained on your processes and given access to your tools. No new software for you.",
    },
    {
        icon: Rocket,
        title: "Go live",
        text: "We start handling the work and keep you updated, so you always know what's happening.",
    },
];

export default function HowWeStart() {
    return (
        <section
            id="how-we-start"
            className="scroll-mt-24 bg-white px-6 py-16 sm:py-20"
        >
            <div className="mx-auto max-w-7xl">

                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        How we start
                    </p>
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Getting started is simple
                    </h2>
                </div>

                <div className="relative">

                    {/* line joining the steps (desktop) */}
                    <div
                        aria-hidden="true"
                        className="absolute left-[16%] right-[16%] top-14 hidden h-0.5 bg-gradient-to-r from-blue-200 via-orange-200 to-blue-200 md:block"
                    />

                    <ol className="relative grid gap-6 md:grid-cols-3">

                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <li
                                    key={step.title}
                                    className="relative rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="relative mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-md">
                                        <Icon size={22} aria-hidden="true" />
                                        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                                        {index + 1}
                                    </span>
                                    </div>
                                    <h3 className="mb-3 text-xl font-bold text-gray-900">
                                        {step.title}
                                    </h3>
                                    <p className="leading-7 text-gray-600">
                                        {step.text}
                                    </p>
                                </li>
                            );
                        })}
                    </ol>

                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/about#process"
                        className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:gap-3"
                    >
                        See our full process
                        <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>

            </div>
        </section>
    );
}