import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.customerSupport);

import Link from "next/link";
import {
    Headphones,
    MessageCircle,
    ShoppingCart,
    ClipboardList,
    RefreshCcw,
    Users,
    CheckCircle2,
    ArrowUpRight,
    ChevronDown,
    Clock3,
    CalendarDays,
    FileText,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   WHAT THE SERVICE INCLUDES
================================== */

const services = [
    {
        icon: MessageCircle,
        title: "Every Customer Question",
        description:
            "Product, sizing, stock and service questions answered clearly and quickly.",
    },
    {
        icon: ShoppingCart,
        title: "Orders, Returns & Refunds",
        description:
            "Delivery updates, missing parcels, returns and refunds, handled by your policy.",
    },
    {
        icon: Headphones,
        title: "Complaints, Handled Calmly",
        description:
            "Unhappy customers listened to and helped, with real problems passed to your team.",
    },
    {
        icon: ClipboardList,
        title: "Tickets Tracked to the End",
        description:
            "Every request logged and followed until it's closed, so nothing slips through.",
    },
    {
        icon: RefreshCcw,
        title: "Proactive Follow-Ups",
        description:
            "Customers updated before they have to ask, \"where's my refund?\"",
    },
    {
        icon: Users,
        title: "One Team, Every Channel",
        description:
            "Email, live chat, WhatsApp, social messages and marketplace inboxes, covered by one team.",
    },
];

/* ==================================
   WHO NEEDS THIS SERVICE
================================== */

const audiences = [
    "Customer messages arrive on five channels and nobody sees them all",
    "Returns and complaints take more time than selling",
    "You're answering customers late at night or at weekends",
    "Replies are slow and reviews are starting to show it",
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        title: "Learn",
        description:
            "Your products, policies, channels and the hours you need covered.",
    },
    {
        number: "02",
        title: "Prepare",
        description:
            "Reply templates, complaint rules and escalation contacts, approved by you.",
    },
    {
        number: "03",
        title: "Support",
        description:
            "We answer your customers on every agreed channel, inside your own tools.",
    },
    {
        number: "04",
        title: "Review",
        description:
            "We flag recurring problems, like a product that keeps getting returned, so you can fix the cause.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    "Product details, policies and your most common questions",
    "Access to the channels we'll cover, such as your helpdesk, inbox, chat or WhatsApp Business",
    "Your rules for complaints, refunds and exceptions",
    "One contact person for approvals and escalations",
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        title: "Part-Time",
        subtitle: "Set hours each day, for steady volume",
        icon: Clock3,
        features: [
            "Customers answered during agreed hours",
            "Orders, returns and questions",
            "Escalations to your team",
        ],
    },
    {
        title: "Full Business Day",
        subtitle: "For a steady flow of customers on several channels",
        icon: Users,
        features: [
            "Team assigned to your brand",
            "All agreed channels covered",
            "Regular updates and reporting",
        ],
    },
    {
        title: "Extended & 24/7",
        subtitle: "For high volume or customers in many time zones",
        icon: CalendarDays,
        features: [
            "Evenings, weekends or 24/7",
            "Team size matched to your volume",
            "Extra cover for sales and busy seasons",
        ],
    },
];

/* ==================================
   FAQs
================================== */

const faqs = [
    {
        question: "Which channels can you cover?",
        answer:
            "Email, live chat, WhatsApp Business, social media messages and marketplace inboxes such as Amazon or eBay. We agree the exact channels with you.",
    },
    {
        question: "How is this different from Live Chat or Email Support?",
        answer:
            "Those cover one channel each. Customer Support brings all your channels under one team, so every customer gets the same answer wherever they write.",
    },
    {
        question: "Can you support customers 24/7?",
        answer:
            "Yes. Our office is open Monday to Friday, 7 AM to 5 PM (EST), and customer support can run evenings, weekends or 24/7, depending on your volume.",
    },
    {
        question: "How do you handle angry customers?",
        answer:
            "Calmly, using your complaint rules. Anything that needs a manager's decision goes to your contact person with full notes.",
    },
    {
        question: "Will replies sound like our brand?",
        answer:
            "Yes. We use your tone guide and templates, or build them with you, and you approve them before we start.",
    },
    {
        question: "Can we add more cover as we grow?",
        answer:
            "Yes. Start with what you need now and add hours, channels or team members as your business grows.",
    },
];

/* ==================================
   SECTION HEADING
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
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-orange-700">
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

export default function CustomerSupportPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-orange-700">
                            Customer Support
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Every customer answered,{" "}
                            <span className="block text-orange-700">
                                on every channel
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            One RiMax team looks after your customers across
                            email, chat, WhatsApp and social messages: orders,
                            returns, complaints and questions, all answered the
                            way you would.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-orange-700"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#customer-services"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-orange-400"
                            >
                                See What&apos;s Included
                                <ArrowRight size={18} />
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-orange-600" />
                                All channels, one team
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-orange-600" />
                                Up to 24/7 coverage
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-orange-600" />
                                Replies in your brand&apos;s voice
                            </span>

                        </div>
                    </div>

                    {/* RIGHT */}

                    <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xl sm:p-8">

                        <div className="flex items-center gap-4 border-b border-gray-100 pb-5">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">
                                <Headphones size={29} className="text-orange-700" />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    How a request is handled
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Example: a late delivery
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 space-y-4">

                            <div className="flex items-start gap-4 rounded-xl bg-orange-50 p-4">
                                <MessageCircle
                                    size={22}
                                    className="mt-1 shrink-0 text-orange-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        1. Customer writes in
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        &quot;My order hasn&apos;t arrived and it&apos;s been a week.&quot;
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-gray-50 p-4">
                                <ClipboardList
                                    size={22}
                                    className="mt-1 shrink-0 text-orange-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        2. We check and act
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Tracking checked, courier contacted, customer updated the same day.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-orange-50 p-4">
                                <RefreshCcw
                                    size={22}
                                    className="mt-1 shrink-0 text-orange-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        3. Resolved or escalated
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Parcel found, or a replacement offered under your policy.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-orange-700">
                            <ShieldCheck size={18} />
                            One owner from first message to resolution
                        </div>

                    </div>

                </div>
            </section>

            {/* ==================================
                WHAT SERVICE INCLUDES
            ================================== */}

            <section
                id="customer-services"
                className="scroll-mt-24 py-14 sm:py-16"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="Everything your customers need, handled"
                        description="From the first question to the last follow-up, on whichever channel they use."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
                                        <Icon size={24} className="text-orange-700" />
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
                            <Users size={26} className="text-orange-700" />

                            <h2 className="text-2xl font-bold text-gray-900">
                                Sound familiar?
                            </h2>
                        </div>

                        <div className="space-y-4">

                            {audiences.map((item) => (
                                <div key={item} className="flex items-start gap-3">

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-orange-600"
                                    />

                                    <p className="leading-7 text-gray-600">
                                        {item}
                                    </p>

                                </div>
                            ))}

                        </div>
                    </div>

                    {/* REQUIREMENTS */}

                    <div className="rounded-3xl bg-white p-7 shadow-sm">

                        <div className="mb-5 flex items-center gap-3">
                            <FileText size={26} className="text-orange-700" />

                            <h2 className="text-2xl font-bold text-gray-900">
                                What we&apos;ll need from you
                            </h2>
                        </div>

                        <div className="space-y-4">

                            {requirements.map((item) => (
                                <div key={item} className="flex items-start gap-3">

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-orange-600"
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
                        title="From first call to happy customers"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            >

                                <span className="text-3xl font-extrabold text-orange-600">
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
                        label="Coverage Options"
                        title="Choose your coverage"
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
                                            ? "border-orange-400 bg-orange-50"
                                            : "border-gray-200 bg-white"
                                    }`}
                                >

                                    <Icon size={30} className="text-orange-700" />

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
                                                    className="mt-1 shrink-0 text-orange-600"
                                                />

                                                <span className="text-sm leading-6 text-gray-700">
                                                    {feature}
                                                </span>

                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 rounded-xl bg-orange-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-700"
                                    >
                                        Discuss This Option
                                    </Link>

                                </div>
                            );
                        })}

                    </div>

                    <p className="mt-5 text-center text-sm text-gray-500">
                        Hours, channels, team size and pricing are agreed during
                        your free consultation.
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
                        title="Customer support questions, answered"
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
                                        className="shrink-0 text-orange-700 transition group-open:rotate-180"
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

            <section className="bg-gradient-to-r from-orange-600 to-amber-600 py-14 text-white">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Give every customer a fast, friendly answer
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-8 text-orange-50">
                        Tell us which channels your customers use and the
                        hours you need covered. We&apos;ll suggest the right setup
                        in a free consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-orange-700 shadow-lg transition hover:-translate-y-1"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={19} />
                    </Link>

                </div>
            </section>

        </div>
    );
}