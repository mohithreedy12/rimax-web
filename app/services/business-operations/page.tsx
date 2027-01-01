import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.businessOperations);

import Link from "next/link";
import {
    BriefcaseBusiness,
    ClipboardList,
    Package,
    FileSpreadsheet,
    Workflow,
    CalendarCheck,
    BarChart3,
    Users,
    CheckCircle2,
    ArrowUpRight,
    ArrowRight,
    ChevronDown,
    Clock3,
    CalendarDays,
    FileText,
    ShieldCheck,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   WHAT THE SERVICE INCLUDES
================================== */

const services = [
    {
        icon: Package,
        title: "Order Processing",
        description:
            "New orders checked, entered and passed to fulfilment, with problem orders flagged early.",
    },
    {
        icon: ClipboardList,
        title: "Product Listings",
        description:
            "New products uploaded, prices and stock updated, and descriptions kept accurate across your store.",
    },
    {
        icon: FileSpreadsheet,
        title: "Data Entry & Records",
        description:
            "Spreadsheets, customer records and order data kept clean and up to date.",
    },
    {
        icon: Workflow,
        title: "Supplier & Courier Follow-Ups",
        description:
            "Chasing suppliers, couriers and partners for updates, so you don't have to.",
    },
    {
        icon: CalendarCheck,
        title: "Daily Admin",
        description:
            "Inbox sorting, scheduling, document filing and the small tasks that pile up every day.",
    },
    {
        icon: BarChart3,
        title: "Simple Reports",
        description:
            "Daily or weekly summaries of orders, stock and open tasks, in the format you prefer.",
    },
];

/* ==================================
   WHO NEEDS THIS SERVICE
================================== */

const audiences = [
    "You spend evenings entering orders and updating spreadsheets",
    "New products wait days before they're listed",
    "Chasing suppliers and couriers eats into your week",
    "Small tasks pile up because nobody owns them",
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        title: "List the Work",
        description:
            "We go through the tasks you do every day and pick the ones to hand over.",
    },
    {
        number: "02",
        title: "Write It Down",
        description:
            "Step-by-step checklists for each task, approved by you, so it's done the same way every time.",
    },
    {
        number: "03",
        title: "Take It Over",
        description:
            "Our team does the work daily, inside your tools, and flags anything unusual.",
    },
    {
        number: "04",
        title: "Report & Refine",
        description:
            "You get regular updates, and we look for faster ways to do the same work.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    "A list or quick walkthrough of the tasks you want to hand over",
    "Access to the tools involved, such as your store admin, spreadsheets or order system",
    "Any templates, price lists or documents we'll work from",
    "One contact person for approvals and questions",
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        title: "Part-Time",
        subtitle: "A few hours a day for routine tasks",
        icon: Clock3,
        features: [
            "Agreed daily task list",
            "Order and data updates",
            "End-of-day summary",
        ],
    },
    {
        title: "Full Business Day",
        subtitle: "For a steady daily workload",
        icon: Users,
        features: [
            "Team assigned to your business",
            "Orders, listings and admin covered",
            "Regular updates and reporting",
        ],
    },
    {
        title: "Flexible & Seasonal",
        subtitle: "For changing or busy periods",
        icon: CalendarDays,
        features: [
            "Extra hands for sales and launches",
            "Team size matched to workload",
            "Extended hours when you need them",
        ],
    },
];

/* ==================================
   FAQs
================================== */

const faqs = [
    {
        question: "What kind of tasks can you take over?",
        answer:
            "Order processing, product listings, data entry, supplier and courier follow-ups, daily admin and simple reporting. We agree the exact task list with you.",
    },
    {
        question: "Can you work in our existing tools?",
        answer:
            "Yes. We work in your store admin, spreadsheets, order system and task tools, so nothing changes on your side.",
    },
    {
        question: "Do you support e-commerce operations?",
        answer:
            "Yes. Orders, listings, stock updates and fulfilment follow-ups for stores like Shopify, WooCommerce, Amazon and eBay are a core part of this service.",
    },
    {
        question: "How do we keep track of the work?",
        answer:
            "Each task has an agreed checklist, and you get regular updates showing what's done and what needs your attention.",
    },
    {
        question: "Will you make decisions for us?",
        answer:
            "No. We follow your instructions. Anything that needs approval, like refunds above a limit, payments or policy exceptions, comes back to you.",
    },
    {
        question: "Can we start part-time?",
        answer:
            "Yes. You can start with a few hours a day and add more as your operations grow.",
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
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-purple-700">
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

export default function BusinessOperationsPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-indigo-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-purple-700">
                            Business Operations
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Hand over the busywork,{" "}
                            <span className="block text-purple-700">
                                keep the business
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            Orders, product listings, data entry and supplier
                            follow-ups, handled every day by a RiMax team, so
                            your time goes into growing the business, not
                            running the back office.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-purple-800"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#operations-services"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-purple-400"
                            >
                                See What&apos;s Included
                                <ArrowRight size={18} />
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-purple-700"
                                />
                                Done daily, by checklist
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-purple-700"
                                />
                                Works in your tools
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-purple-700"
                                />
                                Start part-time
                            </span>

                        </div>
                    </div>

                    {/* RIGHT - OPERATIONS PREVIEW */}

                    <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl sm:p-8">

                        <div className="flex items-center gap-4 border-b border-gray-100 pb-5">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100">
                                <BriefcaseBusiness
                                    size={29}
                                    className="text-purple-700"
                                />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    A typical morning
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Example: online store back office
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 space-y-4">

                            <div className="flex items-start gap-4 rounded-xl bg-purple-50 p-4">

                                <ClipboardList
                                    size={22}
                                    className="mt-1 shrink-0 text-purple-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        42 new orders
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Checked, entered and sent to fulfilment. 2 address problems flagged.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-gray-50 p-4">

                                <Workflow
                                    size={22}
                                    className="mt-1 shrink-0 text-purple-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        15 products updated
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        New stock listed, prices changed and sold-out items hidden.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-purple-50 p-4">

                                <CheckCircle2
                                    size={22}
                                    className="mt-1 shrink-0 text-purple-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Summary sent
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        What&apos;s done, what&apos;s waiting, and what needs your OK.
                                    </p>
                                </div>

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-purple-700">
                            <ShieldCheck size={18} />
                            Your back office, done before lunch
                        </div>

                    </div>

                </div>
            </section>

            {/* ==================================
                WHAT THE SERVICE INCLUDES
            ================================== */}

            <section
                id="operations-services"
                className="scroll-mt-24 py-14 sm:py-16"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="The work we take off your desk"
                        description="The repeat tasks that keep your business running, done every day."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50">
                                        <Icon
                                            size={24}
                                            className="text-purple-700"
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
                                className="text-purple-700"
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
                                        className="mt-1 shrink-0 text-purple-700"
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
                                className="text-purple-700"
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
                                        className="mt-1 shrink-0 text-purple-700"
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
                        label="How We Set It Up"
                        title="From your to-do list to ours"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            >

                                <span className="text-3xl font-extrabold text-purple-700">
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
                        label="Support Options"
                        title="Choose how much help you need"
                        description="Pick what fits today, and change it as you grow."
                    />

                    <div className="grid gap-5 md:grid-cols-3">

                        {packages.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                                        index === 1
                                            ? "border-purple-400 bg-purple-50"
                                            : "border-gray-200 bg-white"
                                    }`}
                                >

                                    <Icon
                                        size={30}
                                        className="text-purple-700"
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
                                                    className="mt-1 shrink-0 text-purple-700"
                                                />

                                                <span className="text-sm leading-6 text-gray-700">
                                                    {feature}
                                                </span>

                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 rounded-xl bg-purple-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-purple-800"
                                    >
                                        Discuss This Option
                                    </Link>

                                </div>
                            );
                        })}

                    </div>

                    <p className="mt-5 text-center text-sm text-gray-500">
                        Hours, team size and pricing are agreed during your
                        free consultation.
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
                        title="Business operations questions, answered"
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
                                        className="shrink-0 text-purple-700 transition group-open:rotate-180"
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

            <section className="bg-gradient-to-r from-purple-700 to-indigo-700 py-14 text-white">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Get your evenings back
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-8 text-purple-100">
                        Tell us which tasks take up your day. We&apos;ll suggest
                        what to hand over, and how, in a free consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={19} />
                    </Link>

                </div>
            </section>

        </div>
    );
}