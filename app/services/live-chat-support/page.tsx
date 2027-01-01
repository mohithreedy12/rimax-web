import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.liveChatSupport);

import Link from "next/link";

import {
    MessageSquare,
    Mail,
    ShoppingCart,
    HelpCircle,
    Users,
    Clock3,
    CheckCircle2,
    ArrowUpRight,
    ChevronDown,
    Headphones,
    ClipboardList,
    Settings,
    PlayCircle,
    BarChart3,
    ShieldCheck,
    FileText,
    BookOpen,
    KeyRound,
    CalendarDays,
    UserRound,
    Layers,
    ArrowRight,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   WHAT THE SERVICE INCLUDES
================================== */

const inclusions = [
    {
        icon: MessageSquare,
        title: "Product Questions",
        description:
            "Sizes, stock, prices and \"which one is right for me?\", answered from your own product information.",
    },
    {
        icon: ShoppingCart,
        title: "Order Status",
        description:
            "\"Where's my order?\", delivery dates, address changes and tracking links.",
    },
    {
        icon: Headphones,
        title: "Returns & Refunds",
        description:
            "We explain your policy and start returns or refunds exactly the way you've set out.",
    },
    {
        icon: Users,
        title: "Pre-Sales Help",
        description:
            "Help undecided visitors choose and check out, instead of leaving your site.",
    },
    {
        icon: ClipboardList,
        title: "Smart Escalations",
        description:
            "Anything outside the agreed rules goes to your team with full notes, so customers never repeat themselves.",
    },
    {
        icon: BarChart3,
        title: "Chat Reports",
        description:
            "Regular summaries of chat volume, top questions and recurring problems, so you can fix the cause.",
    },
];

/* ==================================
   WHO NEEDS THIS SERVICE
================================== */

const audiences = [
    {
        icon: ShoppingCart,
        title: "E-commerce Stores",
        description:
            "Lots of \"where's my order?\" and product questions every day.",
    },
    {
        icon: Layers,
        title: "D2C Brands",
        description:
            "You want every chat to sound like your brand, not a call centre.",
    },
    {
        icon: MessageSquare,
        title: "Growing Businesses",
        description:
            "Chats are piling up and nobody on your team really owns them.",
    },
    {
        icon: Globe2Icon,
        title: "Service Businesses",
        description:
            "Visitors ask questions on your website before they book or buy.",
    },
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        icon: ClipboardList,
        title: "Learn Your Business",
        description:
            "Your products, policies, most common questions and the hours you need covered.",
    },
    {
        number: "02",
        icon: Settings,
        title: "Build Your Playbook",
        description:
            "Saved replies, tone of voice and escalation rules, all approved by you.",
    },
    {
        number: "03",
        icon: PlayCircle,
        title: "Go Live",
        description:
            "We start answering chats in the chat tool you already use.",
    },
    {
        number: "04",
        icon: BarChart3,
        title: "Review & Improve",
        description:
            "We share what customers ask most and keep the answers up to date.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    {
        icon: BookOpen,
        title: "Product & Policy Info",
        description:
            "Product details, prices, shipping, returns and your most common questions.",
    },
    {
        icon: KeyRound,
        title: "Access to Your Chat Tool",
        description:
            "A login for your website chat or helpdesk, such as Tidio, Intercom, Gorgias or Zendesk.",
    },
    {
        icon: FileText,
        title: "Your Rules",
        description:
            "How you like to reply, what we can decide ourselves, and who handles exceptions.",
    },
    {
        icon: Users,
        title: "One Contact Person",
        description:
            "Someone on your side for questions, approvals and escalations.",
    },
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        icon: Clock3,
        title: "Part-Time",
        subtitle: "Set hours each day, for steady chat volume",
        features: [
            "Chats covered during agreed hours",
            "Product questions and order help",
            "Escalations to your team",
            "Regular chat summary",
        ],
        highlighted: false,
    },
    {
        icon: UserRound,
        title: "Full Business Day",
        subtitle: "Consistent cover across your working day",
        features: [
            "Team assigned to your brand",
            "Full business-day coverage",
            "Replies in your brand's tone",
            "Regular updates and reporting",
        ],
        highlighted: true,
    },
    {
        icon: CalendarDays,
        title: "Extended & 24/7",
        subtitle: "For high volume or customers in many time zones",
        features: [
            "Evenings, weekends or 24/7",
            "Team size matched to chat volume",
            "Custom escalation rules",
            "Extra cover for sales and busy seasons",
        ],
        highlighted: false,
    },
];

/* ==================================
   LIVE CHAT FAQs
================================== */

const faqs = [
    {
        question: "What kind of chats can you handle?",
        answer:
            "Product questions, order status, delivery, returns, refunds and pre-sales help. We agree the exact list with you before we start.",
    },
    {
        question: "Can you cover chats 24/7?",
        answer:
            "Yes. Our office is open Monday to Friday, 7 AM to 5 PM (EST), and live chat cover can run evenings, weekends or 24/7, depending on your volume.",
    },
    {
        question: "Do I need to change my chat tool?",
        answer:
            "No. We work in the tool you already use, as long as it lets you add team members.",
    },
    {
        question: "How will your team learn my business?",
        answer:
            "We go through your products, policies and common questions, then build saved replies and rules that you approve before we go live.",
    },
    {
        question: "What happens with difficult chats?",
        answer:
            "We follow your escalation rules. Anything we can't resolve goes to your team with full notes, so the customer doesn't have to repeat themselves.",
    },
    {
        question: "Can I start small?",
        answer:
            "Yes. You can start with part-time cover and add hours as your chat volume grows.",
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
        <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-700">
                {label}
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {title}
            </h2>

            {description && (
                <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

/* ==================================
   MAIN PAGE
================================== */

export default function LiveChatSupportPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO SECTION
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />

                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>

                        <p className="mb-5 text-sm font-bold uppercase tracking-[3px] text-blue-700">
                            Live Chat Support
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Live chat that answers buyers{" "}
                            <span className="block text-blue-700">
                                while they&apos;re still on your site
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            Our trained team replies to your website and store
                            chats in your brand&apos;s voice: product questions,
                            order status, returns and pre-sales help, with
                            anything tricky passed to you.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#service-includes"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-blue-500 hover:text-blue-700"
                            >
                                See What&apos;s Included
                                <ArrowRight size={18} />
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-blue-700" />
                                Up to 24/7 coverage
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-blue-700" />
                                Replies in your brand&apos;s voice
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-blue-700" />
                                Works in your chat tool
                            </span>

                        </div>

                    </div>

                    {/* RIGHT - CHAT PREVIEW */}

                    <div className="relative mx-auto w-full max-w-lg">

                        <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-2xl sm:p-7">

                            <div className="flex items-center gap-4 border-b border-gray-100 pb-5">

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                                    <MessageSquare size={28} className="text-blue-700" />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Customer Support
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Example customer conversation
                                    </p>
                                </div>

                            </div>

                            <div className="space-y-5 py-7">

                                <div className="flex justify-end">

                                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-700 px-5 py-4 text-sm leading-6 text-white">
                                        Hi! Can you help me check the
                                        delivery status of my order?
                                    </div>

                                </div>

                                <div className="flex justify-start">

                                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gray-100 px-5 py-4 text-sm leading-6 text-gray-800">
                                        Of course! Please share your
                                        order number so I can check
                                        the available details.
                                    </div>

                                </div>

                                <div className="flex justify-end">

                                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-700 px-5 py-4 text-sm leading-6 text-white">
                                        Sure, my order number is #12345.
                                    </div>

                                </div>

                                <div className="flex justify-start">

                                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gray-100 px-5 py-4 text-sm leading-6 text-gray-800">
                                        Thanks! Order #12345 shipped
                                        yesterday and should arrive on
                                        Thursday. Here&apos;s your tracking link.
                                    </div>

                                </div>

                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">

                                <ShieldCheck size={21} className="text-blue-700" />

                                <p className="text-sm font-medium text-gray-700">
                                    Answered in one conversation, no waiting for email
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ==================================
                1. WHAT SERVICE INCLUDES
            ================================== */}

            <section
                id="service-includes"
                className="scroll-mt-24 py-16 sm:py-20"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="What we handle in your chats"
                        description="The questions that fill your chat window every day, answered the way you would."
                    />

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                        {inclusions.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                                >

                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                                        <Icon size={24} className="text-blue-700" />
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-gray-600">
                                        {item.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>

            {/* ==================================
                2. WHO NEEDS THIS SERVICE
            ================================== */}

            <section className="bg-gray-50 py-16 sm:py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="Who It's For"
                        title="Is live chat support right for you?"
                        description="It usually is if any of these sound familiar."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {audiences.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >

                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                                        <Icon size={24} className="text-blue-700" />
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-gray-600">
                                        {item.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>

            {/* ==================================
                3. HOW RIMAX DELIVERS IT
            ================================== */}

            <section className="py-16 sm:py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="How We Set It Up"
                        title="From first call to answering chats"
                        description="What happens after you contact us."
                    />

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => {

                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                >

                                    <div className="mb-5 flex items-center justify-between">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                                            <Icon size={24} className="text-blue-700" />
                                        </div>

                                        <span className="text-3xl font-extrabold text-blue-100">
                                            {step.number}
                                        </span>

                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {step.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-gray-600">
                                        {step.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>

            {/* ==================================
                4. CLIENT REQUIREMENTS
            ================================== */}

            <section className="bg-gray-50 py-16 sm:py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="Getting Started"
                        title="What we'll need from you"
                        description="A short list. Most businesses already have most of it."
                    />

                    <div className="grid gap-5 md:grid-cols-2">

                        {requirements.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                >

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                                        <Icon size={24} className="text-blue-700" />
                                    </div>

                                    <div>

                                        <h3 className="mb-2 text-lg font-bold text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm leading-7 text-gray-600">
                                            {item.description}
                                        </p>

                                    </div>

                                </div>
                            );

                        })}

                    </div>

                    <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">

                        <p className="text-sm leading-7 text-blue-900">
                            <strong>Note:</strong> The exact list depends on your
                            tools and the work you hand over.
                        </p>

                    </div>

                </div>

            </section>

            {/* ==================================
                TRUST & SECURITY
            ================================== */}

            <TrustBand />

            {/* ==================================
                5. ENGAGEMENT MODELS
            ================================== */}

            <section className="py-16 sm:py-20">

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="Coverage Options"
                        title="Choose your coverage"
                        description="Pick what fits today, and change it as you grow."
                    />

                    <div className="grid gap-6 lg:grid-cols-3">

                        {packages.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className={`flex h-full flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                                        item.highlighted
                                            ? "border-blue-500 bg-blue-50 shadow-lg"
                                            : "border-gray-200 bg-white shadow-sm"
                                    }`}
                                >

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                                        <Icon size={27} className="text-blue-700" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-gray-600">
                                        {item.subtitle}
                                    </p>

                                    <div className="my-6 border-t border-gray-200" />

                                    <ul className="mb-8 flex-grow space-y-4">

                                        {item.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3 text-sm leading-6 text-gray-700"
                                            >
                                                <CheckCircle2
                                                    size={19}
                                                    className="mt-0.5 shrink-0 text-blue-700"
                                                />

                                                <span>{feature}</span>
                                            </li>
                                        ))}

                                    </ul>

                                    <Link
                                        href="/contact"
                                        className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${
                                            item.highlighted
                                                ? "bg-blue-700 text-white hover:bg-blue-800"
                                                : "border border-blue-200 bg-white text-blue-700 hover:bg-blue-50"
                                        }`}
                                    >
                                        Discuss This Option
                                        <ArrowUpRight size={18} />
                                    </Link>

                                </div>
                            );

                        })}

                    </div>

                    <p className="mt-6 text-center text-sm leading-6 text-gray-500">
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
                6. FAQ SECTION
            ================================== */}

            <section className="bg-gray-50 py-16 sm:py-20">

                <div className="mx-auto max-w-6xl px-6">

                    <SectionHeading
                        label="Common Questions"
                        title="Live chat questions, answered"
                    />

                    <div className="grid items-start gap-4 md:grid-cols-2">

                        {faqs.map((faq, index) => (

                            <details
                                key={faq.question}
                                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm open:border-blue-200 open:shadow-md"
                            >

                                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">

                                    <span className="flex items-start gap-3">

                                        <span className="text-blue-700">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="text-sm leading-6 sm:text-base">
                                            {faq.question}
                                        </span>

                                    </span>

                                    <ChevronDown
                                        size={19}
                                        className="mt-1 shrink-0 text-blue-700 transition-transform group-open:rotate-180"
                                    />

                                </summary>

                                <div className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                                    {faq.answer}
                                </div>

                            </details>

                        ))}

                    </div>

                </div>

            </section>

            {/* ==================================
                7. CONSULTATION CTA
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-indigo-700 py-16 text-white sm:py-20">

                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="relative mx-auto max-w-4xl px-6 text-center">

                    <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-blue-100">
                        Let&apos;s Work Together
                    </p>

                    <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                        Stop losing sales to unanswered chats
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
                        Tell us your chat volume and the hours you need
                        covered. We&apos;ll suggest the right setup in a free
                        consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={20} />
                    </Link>

                </div>

            </section>

        </div>
    );
}

/* ==================================
   SMALL CUSTOM ICON COMPONENT
================================== */

function Globe2Icon({ size = 24, className = "" }: {
    size?: number;
    className?: string;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    );
}