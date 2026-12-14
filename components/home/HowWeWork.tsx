import {
    PhoneCall,
    ClipboardList,
    GraduationCap,
    Rocket,
    TrendingUp,
} from "lucide-react";

/* ==================================
   FROM FIRST CALL TO GO-LIVE (About page)
   The detailed version. The home page shows a
   short 3-step summary ("Getting started is simple").
================================== */

const steps = [
    {
        icon: PhoneCall,
        title: "Discovery call",
        description:
            "We learn your products, tools, workload and what \"good\" looks like for you.",
    },
    {
        icon: ClipboardList,
        title: "Clear plan",
        description:
            "You get a plan in writing: which tasks we take on, team size and working hours.",
    },
    {
        icon: GraduationCap,
        title: "Training & setup",
        description:
            "Your team learns your products, policies and tone, and gets access to your tools.",
    },
    {
        icon: Rocket,
        title: "Go live",
        description:
            "We start handling the work, checked closely during the first weeks.",
    },
    {
        icon: TrendingUp,
        title: "Review & grow",
        description:
            "Regular check-ins to review quality, fix gaps and add more as you grow.",
    },
];

export default function HowWeWork() {
    return (
        <section
            id="process"
            className="scroll-mt-12 bg-white pt-20 pb-10"
        >
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 text-center">
                    <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-blue-700">
                        Our Process
                    </p>

                    <h2 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl">
                        From first call to go-live
                    </h2>

                    <p className="mx-auto max-w-3xl text-xl leading-8 text-gray-600">
                        No long onboarding projects. Here&apos;s exactly what
                        happens after you contact us.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.title}
                                className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                                        <Icon
                                            size={28}
                                            className="text-blue-700"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span className="text-3xl font-extrabold text-blue-100">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="leading-7 text-gray-600">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}