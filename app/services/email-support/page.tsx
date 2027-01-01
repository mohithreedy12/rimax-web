import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.emailSupport);

import Link from "next/link";

import {
    Mail,
    Inbox,
    Clock3,
    CheckCircle2,
    ArrowUpRight,
    ChevronDown,
    ShoppingCart,
    MessageSquare,
    FileText,
    BarChart3,
    Users,
    Settings,
    ClipboardList,
    Send,
    ShieldCheck,
    CalendarDays,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";
import TrustBand from "@/components/common/TrustBand";

/* ==================================
   WHAT EMAIL SUPPORT INCLUDES
================================== */

const services = [
    {
        icon: Inbox,
        title: "Inbox Under Control",
        description:
            "Every email sorted, labelled and prioritised, so urgent ones are never buried.",
    },
    {
        icon: MessageSquare,
        title: "Product Questions",
        description:
            "Clear, friendly answers about your products, sizes, stock and services.",
    },
    {
        icon: ShoppingCart,
        title: "Orders, Returns & Refunds",
        description:
            "Delivery updates, address changes, returns and refunds, handled by your policy.",
    },
    {
        icon: ClipboardList,
        title: "Ticket Tracking",
        description:
            "Open requests tracked until they're closed, with anything tricky passed to your team.",
    },
    {
        icon: Send,
        title: "Follow-Ups",
        description:
            "Customers kept updated on pending requests, so they don't have to email twice.",
    },
    {
        icon: BarChart3,
        title: "Inbox Reports",
        description:
            "Regular summaries of email volume, open requests and the questions that keep coming back.",
    },
];

/* ==================================
   WHO NEEDS EMAIL SUPPORT
================================== */

const audiences = [
    "Your inbox fills up faster than your team can clear it",
    "Customers email twice because the first reply took too long",
    "Order, return and refund emails eat up your day",
    "You want every reply to sound like your brand",
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        title: "Learn",
        description:
            "Your products, policies, email volume and the hours you need covered.",
    },
    {
        number: "02",
        title: "Prepare",
        description:
            "Reply templates, tone of voice and escalation rules, all approved by you.",
    },
    {
        number: "03",
        title: "Manage",
        description:
            "We work through your inbox every day, inside your email or helpdesk.",
    },
    {
        number: "04",
        title: "Improve",
        description:
            "We share what customers ask most and keep your templates up to date.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    "Access to your inbox or helpdesk (Gmail, Outlook, Zendesk, Freshdesk and similar)",
    "Product details, policies and your most common questions",
    "Any reply templates or brand guidelines you already have",
    "One contact person for approvals and escalations",
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        title: "Part-Time",
        subtitle: "Set hours each day, for smaller inboxes",
        icon: Clock3,
        features: [
            "Inbox checked during agreed hours",
            "Customer replies and follow-ups",
            "Escalations to your team",
        ],
    },
    {
        title: "Full Business Day",
        subtitle: "For a steady flow of customer emails",
        icon: Users,
        features: [
            "Team assigned to your brand",
            "Tracked tickets from open to closed",
            "Regular updates and reporting",
        ],
    },
    {
        title: "Extended & 24/7",
        subtitle: "For high volume or many time zones",
        icon: CalendarDays,
        features: [
            "Evenings, weekends or 24/7",
            "Team size matched to email volume",
            "Custom escalation rules",
        ],
    },
];

/* ==================================
   EMAIL SUPPORT FAQs
================================== */

const faqs = [
    {
        question: "Can you work in our existing inbox?",
        answer:
            "Yes. We work in your current email or helpdesk, so your customers see replies from your usual address.",
    },
    {
        question: "Can you handle order and refund emails?",
        answer:
            "Yes. We handle delivery, returns and refunds exactly as your policy says, and pass exceptions to your team.",
    },
    {
        question: "Can you cover emails 24/7?",
        answer:
            "Yes. Our office is open Monday to Friday, 7 AM to 5 PM (EST), and email cover can run evenings, weekends or 24/7, depending on your volume.",
    },
    {
        question: "How do you keep our brand voice?",
        answer:
            "We use your templates and tone guide, or build them with you, and you approve them before we start.",
    },
    {
        question: "What happens with complicated emails?",
        answer:
            "Anything outside the agreed rules goes to your contact person with full notes, so nothing gets lost.",
    },
    {
        question: "Can we start small?",
        answer:
            "Yes. You can start with part-time cover and add hours as your email volume grows.",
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

            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-emerald-700">
                {label}
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {title}
            </h2>

            {description && (
                <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                    {description}
                </p>
            )}

        </div>
    );
}

/* ==================================
   MAIN COMPONENT
================================== */

export default function EmailSupportPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>

                        <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-emerald-700">
                            Email Support
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            An inbox that&apos;s{" "}
                            <span className="block text-emerald-700">
                                always under control
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            We sort, answer and follow up on your customer
                            emails every day, from order questions to refunds,
                            so nothing sits unanswered and every reply sounds
                            like you.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-emerald-800"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#email-services"
                                className="rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-emerald-500"
                            >
                                See What&apos;s Included
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-emerald-700" />
                                Nothing left unanswered
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-emerald-700" />
                                Replies in your brand&apos;s voice
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-emerald-700" />
                                Up to 24/7 coverage
                            </span>

                        </div>

                    </div>

                    {/* RIGHT - EMAIL PREVIEW */}

                    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl">

                        <div className="flex items-center gap-3 border-b border-gray-100 pb-5">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                                <Mail size={25} className="text-emerald-700" />
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-900">
                                    Customer Email Support
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Example email response
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 space-y-4">

                            <div className="rounded-xl bg-gray-50 p-4">

                                <p className="text-xs font-semibold uppercase text-gray-500">
                                    Customer Enquiry
                                </p>

                                <p className="mt-2 font-semibold text-gray-900">
                                    Subject: Order Delivery Update
                                </p>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    Hello, I placed an order recently.
                                    Could you please help me check
                                    its delivery status?
                                </p>

                            </div>

                            <div className="rounded-xl bg-emerald-50 p-4">

                                <p className="text-xs font-semibold uppercase text-emerald-700">
                                    Support Response
                                </p>

                                <p className="mt-3 text-sm leading-7 text-gray-700">
                                    Hi Sarah, thanks for your message! Your
                                    order #12345 left our warehouse
                                    yesterday and should reach you on
                                    Thursday. Here&apos;s your tracking link.
                                </p>

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-emerald-700">
                            <ShieldCheck size={18} />
                            Answered in one reply, in your brand&apos;s voice
                        </div>

                    </div>

                </div>

            </section>

            {/* ==================================
                WHAT SERVICE INCLUDES
            ================================== */}

            <section
                id="email-services"
                className="scroll-mt-24 py-14 sm:py-16"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="What we handle in your inbox"
                        description="The emails that take up your day, answered the way you would."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {

                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                                        <Icon size={24} className="text-emerald-700" />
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

                            <Users size={26} className="text-emerald-700" />

                            <h2 className="text-2xl font-bold text-gray-900">
                                Sound familiar?
                            </h2>

                        </div>

                        <div className="space-y-4">

                            {audiences.map((item) => (
                                <div key={item} className="flex items-start gap-3">

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-emerald-700"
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

                            <FileText size={26} className="text-emerald-700" />

                            <h2 className="text-2xl font-bold text-gray-900">
                                What we&apos;ll need from you
                            </h2>

                        </div>

                        <div className="space-y-4">

                            {requirements.map((item) => (
                                <div key={item} className="flex items-start gap-3">

                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-emerald-700"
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
                        title="From first call to a clear inbox"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            >

                                <span className="text-3xl font-extrabold text-emerald-600">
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
                                            ? "border-emerald-400 bg-emerald-50"
                                            : "border-gray-200 bg-white"
                                    }`}
                                >

                                    <Icon size={30} className="text-emerald-700" />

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
                                                    className="mt-1 shrink-0 text-emerald-700"
                                                />

                                                <span className="text-sm leading-6 text-gray-700">
                                                    {feature}
                                                </span>

                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 rounded-xl bg-emerald-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-emerald-800"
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
                        title="Email support questions, answered"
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
                                        className="shrink-0 text-emerald-700 transition group-open:rotate-180"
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

            <section className="bg-gradient-to-r from-emerald-700 to-teal-700 py-14 text-white">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Get your inbox back
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-8 text-emerald-50">
                        Tell us roughly how many emails you get and the hours
                        you need covered. We&apos;ll suggest the right setup in a
                        free consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-emerald-700 shadow-lg transition hover:-translate-y-1"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={19} />
                    </Link>

                </div>

            </section>

        </div>
    );
}