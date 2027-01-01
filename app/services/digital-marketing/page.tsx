import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.digitalMarketing);

import Link from "next/link";
import {
    Megaphone,
    Target,
    PenTool,
    Image,
    CalendarDays,
    BarChart3,
    ClipboardList,
    Users,
    CheckCircle2,
    ArrowUpRight,
    ArrowRight,
    ChevronDown,
    Clock3,
    FileText,
    ShieldCheck,
    Send,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   WHAT THE SERVICE INCLUDES
================================== */

const services = [
    {
        icon: Megaphone,
        title: "Campaign Planning",
        description:
            "Launches, sales and seasonal offers planned step by step, with dates, channels and who does what.",
    },
    {
        icon: Image,
        title: "Ad Creatives",
        description:
            "Ad images, banners and short video edits in the right sizes for each platform, made from your brand assets.",
    },
    {
        icon: Target,
        title: "Ad Setup & Monitoring",
        description:
            "Campaigns set up on platforms like Meta and Google Ads within your approved budget, and checked daily.",
    },
    {
        icon: Send,
        title: "Email Campaigns",
        description:
            "Newsletters, offers and product launch emails written, designed and scheduled in your email tool.",
    },
    {
        icon: PenTool,
        title: "Marketing Copy",
        description:
            "Product descriptions, ad text, landing page copy and offer messages that sound like your brand.",
    },
    {
        icon: BarChart3,
        title: "Clear Reporting",
        description:
            "What ran, what it cost and what it brought in, in plain language, with ideas for next time.",
    },
];

/* ==================================
   WHO NEEDS THIS SERVICE
================================== */

const audiences = [
    "You have a launch or sale coming up and no one to run it",
    "Your ads are set up but nobody checks them regularly",
    "Your email list exists, but you rarely send anything",
    "You need marketing help but can't hire a full in-house team",
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        title: "Goals & Budget",
        description:
            "What you want to achieve, who you're selling to, and the budget you're comfortable with.",
    },
    {
        number: "02",
        title: "Campaign Plan",
        description:
            "Channels, dates, creatives and messages, sent to you for approval before anything runs.",
    },
    {
        number: "03",
        title: "Launch",
        description:
            "Ads, emails and posts go live, and we watch the first results closely.",
    },
    {
        number: "04",
        title: "Report & Improve",
        description:
            "A plain-language report on results, and changes to do better next time.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    "Your goals, products and any upcoming offers or launches",
    "Brand assets: logo, colours, product photos and videos",
    "Access to your ad accounts and email tool (we never pay from our own accounts)",
    "Your ad budget, and one contact person for approvals",
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        title: "Single Campaign",
        subtitle: "For one launch, sale or seasonal push",
        icon: Clock3,
        features: [
            "Campaign plan and creatives",
            "Ads and emails set up and launched",
            "Results report at the end",
        ],
    },
    {
        title: "Monthly Marketing",
        subtitle: "For brands that market every month",
        icon: Users,
        features: [
            "Ongoing ads and email campaigns",
            "Fresh creatives each month",
            "Monthly report and plan",
        ],
    },
    {
        title: "Custom Support",
        subtitle: "Work alongside your own team or agency",
        icon: CalendarDays,
        features: [
            "Creatives or copy only",
            "Extra hands for busy seasons",
            "Tasks agreed around your team",
        ],
    },
];

/* ==================================
   FAQs
================================== */

const faqs = [
    {
        question: "What marketing work can you take on?",
        answer:
            "Campaign planning, ad creatives, ad setup and monitoring, email campaigns, marketing copy and reporting. We agree the exact scope with you.",
    },
    {
        question: "Do you run paid ads?",
        answer:
            "Yes. We set up and monitor ads on platforms like Meta and Google Ads, inside your own ad accounts. Budgets and approvals stay with you.",
    },
    {
        question: "Is the ad budget included in your fee?",
        answer:
            "No. Your ad spend is paid directly to the platform from your account and is separate from our fee, unless we agree otherwise.",
    },
    {
        question: "Can you guarantee sales or leads?",
        answer:
            "No one can honestly promise that. Results depend on your product, offer, budget and market. We promise careful setup, close monitoring and clear reporting.",
    },
    {
        question: "Do you create the ad designs?",
        answer:
            "Yes. Banners, ad images and short video edits made from your brand assets and product photos.",
    },
    {
        question: "Can we hire you for just one campaign?",
        answer:
            "Yes. A product launch, a seasonal sale or a single email campaign is a good way to start working together.",
    },
];

/* ==================================
   REUSABLE SECTION HEADING
================================== */

function SectionHeading({
                            label,
                            title,
                            description,
                        }: {
    label: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-9 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-pink-700">
                {label}
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {title}
            </h2>

            {description && (
                <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                    {description}
                </p>
            )}
        </div>
    );
}

/* ==================================
   MAIN PAGE
================================== */

export default function DigitalMarketingPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-pink-700">
                            Digital Marketing
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Campaigns that go out{" "}
                            <span className="block text-pink-700">
                                on time, every time
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            Ad creatives, ad setup, email campaigns and launch
                            plans, handled by a RiMax team within your budget
                            and with your approval, so good ideas actually go
                            live.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-pink-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-pink-800"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#marketing-services"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-pink-400"
                            >
                                See What&apos;s Included
                                <ArrowRight size={18} />
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-pink-700"
                                />
                                Your budget, your approval
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-pink-700"
                                />
                                Ads, emails &amp; creatives
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-pink-700"
                                />
                                One campaign or monthly
                            </span>

                        </div>
                    </div>

                    {/* RIGHT - MARKETING PREVIEW */}

                    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-xl sm:p-8">

                        <div className="flex items-center gap-4 border-b border-gray-100 pb-5">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100">
                                <Megaphone
                                    size={29}
                                    className="text-pink-700"
                                />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Launch week plan
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Example: new product launch
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 space-y-4">

                            <div className="flex items-start gap-4 rounded-xl bg-pink-50 p-4">

                                <Target
                                    size={22}
                                    className="mt-1 shrink-0 text-pink-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Plan approved
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Goal, audience, dates and budget agreed with you.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-gray-50 p-4">

                                <PenTool
                                    size={22}
                                    className="mt-1 shrink-0 text-pink-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Creatives ready
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        3 ad designs, 1 launch email and offer copy.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-pink-50 p-4">

                                <BarChart3
                                    size={22}
                                    className="mt-1 shrink-0 text-pink-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Live and monitored
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Ads checked daily, report sent after launch.
                                    </p>
                                </div>

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-pink-700">
                            <ShieldCheck size={18} />
                            Nothing runs without your approval
                        </div>

                    </div>

                </div>
            </section>

            {/* ==================================
                WHAT THE SERVICE INCLUDES
            ================================== */}

            <section
                id="marketing-services"
                className="scroll-mt-24 py-14 sm:py-16"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="The marketing work that gets done"
                        description="From the first idea to the final report, handled by one team."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-pink-300 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50">
                                        <Icon
                                            size={24}
                                            className="text-pink-700"
                                        />
                                    </div>

                                    <h3 className="mb-2 text-lg font-bold text-gray-900">
                                        {service.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-gray-600">
                                        {service.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>
            </section>

            {/* ==================================
                WHO NEEDS + CLIENT REQUIREMENTS
            ================================== */}

            <section className="bg-gray-50 py-14 sm:py-16">

                <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">

                    {/* WHO NEEDS */}

                    <div className="rounded-3xl bg-white p-7 shadow-sm">

                        <div className="mb-5 flex items-center gap-3">
                            <Users
                                size={26}
                                className="text-pink-700"
                            />

                            <h2 className="text-2xl font-bold text-gray-900">
                                Sound familiar?
                            </h2>
                        </div>

                        <div className="space-y-4">

                            {audiences.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-pink-700"
                                    />

                                    <p className="leading-7 text-gray-600">
                                        {item}
                                    </p>

                                </div>
                            ))}

                        </div>
                    </div>

                    {/* CLIENT REQUIREMENTS */}

                    <div className="rounded-3xl bg-white p-7 shadow-sm">

                        <div className="mb-5 flex items-center gap-3">
                            <FileText
                                size={26}
                                className="text-pink-700"
                            />

                            <h2 className="text-2xl font-bold text-gray-900">
                                What we&apos;ll need from you
                            </h2>
                        </div>

                        <div className="space-y-4">

                            {requirements.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-pink-700"
                                    />

                                    <p className="leading-7 text-gray-600">
                                        {item}
                                    </p>

                                </div>
                            ))}

                        </div>
                    </div>

                </div>
            </section>

            {/* ==================================
                TRUST & SECURITY
            ================================== */}

            <TrustBand />

            {/* ==================================
                HOW RIMAX DELIVERS
            ================================== */}

            <section className="py-14 sm:py-16">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="How It Works"
                        title="From idea to live campaign"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            >

                                <span className="text-3xl font-extrabold text-pink-700">
                                    {step.number}
                                </span>

                                <h3 className="mt-4 text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {step.description}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* ==================================
                ENGAGEMENT MODELS
            ================================== */}

            <section className="bg-gray-50 py-14 sm:py-16">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="Options"
                        title="One campaign or every month"
                        description="Start with a single campaign and grow from there."
                    />

                    <div className="grid gap-5 md:grid-cols-3">

                        {packages.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                                        index === 1
                                            ? "border-pink-400 bg-pink-50"
                                            : "border-gray-200 bg-white"
                                    }`}
                                >

                                    <Icon
                                        size={30}
                                        className="text-pink-700"
                                    />

                                    <h3 className="mt-4 text-xl font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm text-gray-600">
                                        {item.subtitle}
                                    </p>

                                    <div className="mt-5 flex-grow space-y-3">

                                        {item.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-start gap-2"
                                            >

                                                <CheckCircle2
                                                    size={18}
                                                    className="mt-1 shrink-0 text-pink-700"
                                                />

                                                <span className="text-sm leading-6 text-gray-700">
                                                    {feature}
                                                </span>

                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 rounded-xl bg-pink-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-pink-800"
                                    >
                                        Discuss This Option
                                    </Link>

                                </div>
                            );
                        })}

                    </div>

                    <p className="mt-5 text-center text-sm text-gray-500">
                        Scope and pricing are agreed during your free
                        consultation. Ad spend is always separate and paid from
                        your own accounts.
                        Start with a{" "}
                        <Link href="/about#process" className="font-semibold text-gray-700 underline hover:text-gray-900">
                            1-week free trial
                        </Link>{" "}
                        (5 working days on one service), then a 1-month pilot. After that,
                        plans are month-to-month with 30 days&apos; notice.
                    </p>

                </div>
            </section>

            {/* ==================================
                FAQ
            ================================== */}

            <section className="py-14 sm:py-16">

                <div className="mx-auto max-w-6xl px-6">

                    <SectionHeading
                        label="Common Questions"
                        title="Digital marketing questions, answered"
                    />

                    <div className="grid items-start gap-4 md:grid-cols-2">

                        {faqs.map((faq) => (
                            <details
                                key={faq.question}
                                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                            >

                                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">

                                    <span>{faq.question}</span>

                                    <ChevronDown
                                        size={19}
                                        className="shrink-0 text-pink-700 transition group-open:rotate-180"
                                    />

                                </summary>

                                <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                                    {faq.answer}
                                </p>

                            </details>
                        ))}

                    </div>

                </div>
            </section>

            {/* ==================================
                CONSULTATION CTA
            ================================== */}

            <section className="bg-gradient-to-r from-pink-700 to-rose-700 py-14 text-white">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Have a launch or sale coming up?
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-50">
                        Tell us what you&apos;re planning and your budget. We&apos;ll
                        suggest how to run it in a free consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-pink-700 shadow-lg transition hover:-translate-y-1"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={19} />
                    </Link>

                </div>
            </section>

        </div>
    );
}