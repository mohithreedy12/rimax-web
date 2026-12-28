import {
    PhoneCall,
    ClipboardList,
    GraduationCap,
    FlaskConical,
    TrendingUp,
    FileChartColumn,
    CalendarCheck,
    Siren,
} from "lucide-react";

/* ==================================
   FROM FIRST CALL TO GO-LIVE (About page)
   The detailed version. The home page shows a
   short 4-step summary ("Getting started is simple").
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
            "You get a plan in writing: which tasks we take on, team size, working hours and the targets we'll be measured against.",
    },
    {
        icon: GraduationCap,
        title: "Training & setup",
        description:
            "Your team learns your products, policies and tone, and gets access to your tools.",
    },
    {
        icon: FlaskConical,
        title: "1-week free trial",
        description:
            "Your team works live on one service for 5 working days, free, so you can see the quality before you decide.",
    },
    {
        icon: TrendingUp,
        title: "Pilot, then grow",
        description:
            "A 1-month pilot with weekly reports. Then month-to-month, with no long contract, adding more at your pace.",
    },
];

/* How clients stay informed once work starts */
const updates = [
    {
        icon: FileChartColumn,
        title: "Weekly report",
        text: "What we handled, what's open and anything you should know.",
    },
    {
        icon: CalendarCheck,
        title: "Monthly review call",
        text: "We go through quality and results, and agree what to improve.",
    },
    {
        icon: Siren,
        title: "Fast help when it matters",
        text: "Urgent issues: we reply within 1 hour during working hours. Everything else: the same working day.",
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

                {/* HOW WE KEEP YOU UPDATED */}
                <div className="mt-12 rounded-3xl border border-gray-200 bg-gray-50 p-7 sm:p-9">
                    <h3 className="mb-6 text-center text-2xl font-bold text-gray-900">
                        How we keep you updated
                    </h3>

                    <div className="grid gap-5 md:grid-cols-3">
                        {updates.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.title} className="flex items-start gap-4">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                                        <Icon size={21} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="font-bold text-gray-900">{item.title}</p>
                                        <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}