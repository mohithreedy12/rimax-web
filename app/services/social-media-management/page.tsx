import { pageMetadata, serviceSeo } from "@/lib/seo";
export const metadata = pageMetadata(serviceSeo.socialMediaManagement);

import Link from "next/link";
import {
    Camera,
    CalendarDays,
    PenTool,
    MessageCircle,
    Image,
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
        icon: CalendarDays,
        title: "Monthly Content Calendar",
        description:
            "A month of posts planned around your products, launches, offers and key dates, ready for your approval.",
    },
    {
        icon: PenTool,
        title: "Captions That Sound Like You",
        description:
            "Short, clear captions and hashtags written in your brand's voice, not generic filler.",
    },
    {
        icon: Image,
        title: "On-Brand Graphics",
        description:
            "Post and story designs made from your logo, colours, product photos and approved assets.",
    },
    {
        icon: Send,
        title: "Scheduling & Posting",
        description:
            "Approved posts scheduled at the right times, so your pages never go quiet.",
    },
    {
        icon: MessageCircle,
        title: "Comments & DMs",
        description:
            "Everyday comments and messages answered, with complaints and sales leads passed to you.",
    },
    {
        icon: BarChart3,
        title: "Monthly Report",
        description:
            "What was posted, what people engaged with most, and ideas for next month.",
    },
];

/* ==================================
   WHO NEEDS THIS SERVICE
================================== */

const audiences = [
    "Your last post was weeks ago and you keep meaning to fix it",
    "You have good products but no time to plan content",
    "Comments and DMs go unanswered for days",
    "Every post looks different and the brand feels inconsistent",
];

/* ==================================
   HOW RIMAX DELIVERS
================================== */

const process = [
    {
        number: "01",
        title: "Get to Know Your Brand",
        description:
            "Your products, customers, style, platforms and what you want social media to do.",
    },
    {
        number: "02",
        title: "Plan the Month",
        description:
            "A content calendar with post ideas, captions and designs, sent for your approval.",
    },
    {
        number: "03",
        title: "Post & Reply",
        description:
            "Approved posts go live on schedule, and we keep up with comments and messages.",
    },
    {
        number: "04",
        title: "Learn & Adjust",
        description:
            "A short monthly report and a better plan for next month based on what worked.",
    },
];

/* ==================================
   CLIENT REQUIREMENTS
================================== */

const requirements = [
    "Your logo, brand colours and any style guide",
    "Product photos, videos, offers and upcoming launches",
    "Access to your social media accounts (added as a team member, no password sharing needed where the platform allows it)",
    "One contact person to approve content",
];

/* ==================================
   ENGAGEMENT MODELS
================================== */

const packages = [
    {
        title: "Starter",
        subtitle: "One platform, a steady posting rhythm",
        icon: Clock3,
        features: [
            "Monthly content calendar",
            "Posts designed, written and scheduled",
            "Short monthly summary",
        ],
    },
    {
        title: "Growth",
        subtitle: "Regular content across your main platforms",
        icon: Users,
        features: [
            "Content for multiple platforms",
            "Comments and DMs answered",
            "Monthly report with ideas",
        ],
    },
    {
        title: "Campaign & Custom",
        subtitle: "Launches, sales and special campaigns",
        icon: CalendarDays,
        features: [
            "Extra posts for launches and offers",
            "Custom platforms and schedules",
            "Works alongside your ad campaigns",
        ],
    },
];

/* ==================================
   FAQs
================================== */

const faqs = [
    {
        question: "Which platforms do you manage?",
        answer:
            "Instagram, Facebook and LinkedIn are the most common. Tell us where your customers are and we'll agree the right platforms.",
    },
    {
        question: "Do you create the posts?",
        answer:
            "Yes. We plan, write and design posts using your brand assets and product photos. If you have your own photos or videos, we use those too.",
    },
    {
        question: "Do I approve posts before they go live?",
        answer:
            "Yes. You see the content calendar first, and nothing is published until you approve it.",
    },
    {
        question: "Can you reply to comments and DMs?",
        answer:
            "Yes. We handle everyday comments and messages, and pass complaints, sales leads or sensitive questions to you.",
    },
    {
        question: "Can you guarantee followers or sales?",
        answer:
            "No one can honestly promise that. What we do promise is consistent, on-brand content and quick replies, and we show you what's working each month.",
    },
    {
        question: "Can I start with one platform?",
        answer:
            "Yes. You can start with one platform and add more once the routine is working.",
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
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-cyan-700">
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

export default function SocialMediaManagementPage() {
    return (
        <div className="overflow-hidden bg-white">

            {/* ==================================
                HERO
            ================================== */}

            <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-sky-50 to-white">

                {/* Big faint RiMax logo behind the hero */}
                <BrandWatermark />


                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">

                    {/* LEFT */}

                    <div>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-cyan-700">
                            Social Media Management
                        </p>

                        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Social media that{" "}
                            <span className="block text-cyan-700">
                                never goes quiet
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                            We plan, design and post your content every month,
                            and keep up with comments and messages, so your
                            brand stays active and consistent while you run the
                            business.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-cyan-800"
                            >
                                Get Free Consultation
                                <ArrowUpRight size={19} />
                            </Link>

                            <a
                                href="#social-services"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-cyan-400"
                            >
                                See What&apos;s Included
                                <ArrowRight size={18} />
                            </a>

                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-gray-700">

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-cyan-700"
                                />
                                You approve every post
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-cyan-700"
                                />
                                Posts on a steady schedule
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-cyan-700"
                                />
                                Comments &amp; DMs answered
                            </span>

                        </div>
                    </div>

                    {/* RIGHT - SOCIAL MEDIA PREVIEW */}

                    <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-xl sm:p-8">

                        <div className="flex items-center gap-4 border-b border-gray-100 pb-5">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100">
                                <Camera
                                    size={29}
                                    className="text-cyan-700"
                                />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    This week&apos;s plan
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Example: skincare brand
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 space-y-4">

                            <div className="flex items-start gap-4 rounded-xl bg-cyan-50 p-4">

                                <CalendarDays
                                    size={22}
                                    className="mt-1 shrink-0 text-cyan-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Monday: New product launch
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Carousel post and story, caption approved.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-gray-50 p-4">

                                <PenTool
                                    size={22}
                                    className="mt-1 shrink-0 text-cyan-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Wednesday: Customer tip
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        &quot;How to use it&quot; reel, scheduled for 6 PM.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-start gap-4 rounded-xl bg-cyan-50 p-4">

                                <Send
                                    size={22}
                                    className="mt-1 shrink-0 text-cyan-700"
                                />

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Friday: Weekend offer
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-600">
                                        Offer post plus replies to every comment.
                                    </p>
                                </div>

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-cyan-700">
                            <ShieldCheck size={18} />
                            Planned a month ahead, approved by you
                        </div>

                    </div>

                </div>
            </section>

            {/* ==================================
                WHAT THE SERVICE INCLUDES
            ================================== */}

            <section
                id="social-services"
                className="scroll-mt-24 py-14 sm:py-16"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <SectionHeading
                        label="What's Included"
                        title="Everything your social pages need"
                        description="From the monthly plan to the last reply, handled by one team."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50">
                                        <Icon
                                            size={24}
                                            className="text-cyan-700"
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
                                className="text-cyan-700"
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
                                        className="mt-1 shrink-0 text-cyan-700"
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
                                className="text-cyan-700"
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
                                        className="mt-1 shrink-0 text-cyan-700"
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
                        title="One month, planned and posted"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {process.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            >

                                <span className="text-3xl font-extrabold text-cyan-700">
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
                        label="Plans"
                        title="Choose your plan"
                        description="Start with one platform and grow from there."
                    />

                    <div className="grid gap-5 md:grid-cols-3">

                        {packages.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                                        index === 1
                                            ? "border-cyan-400 bg-cyan-50"
                                            : "border-gray-200 bg-white"
                                    }`}
                                >

                                    <Icon
                                        size={30}
                                        className="text-cyan-700"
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
                                                    className="mt-1 shrink-0 text-cyan-700"
                                                />

                                                <span className="text-sm leading-6 text-gray-700">
                                                    {feature}
                                                </span>

                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 rounded-xl bg-cyan-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-cyan-800"
                                    >
                                        Discuss This Option
                                    </Link>

                                </div>
                            );
                        })}

                    </div>

                    <p className="mt-5 text-center text-sm text-gray-500">
                        Platforms, number of posts and pricing are agreed during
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
                        title="Social media questions, answered"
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
                                        className="shrink-0 text-cyan-700 transition group-open:rotate-180"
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

            <section className="bg-gradient-to-r from-cyan-700 to-blue-700 py-14 text-white">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Keep your brand active, without the daily effort
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-8 text-cyan-50">
                        Tell us your platforms and how often you&apos;d like to
                        post. We&apos;ll suggest a plan in a free consultation.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-cyan-700 shadow-lg transition hover:-translate-y-1"
                    >
                        Get Free Consultation
                        <ArrowUpRight size={19} />
                    </Link>

                </div>
            </section>

        </div>
    );
}