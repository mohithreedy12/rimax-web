import {
    CheckCircle2,
    ChevronDown,
    Handshake,
    HeartHandshake,
    TrendingUp,
} from "lucide-react";

/* ==================================
   ABOUT FAQ DATA
================================== */

const faqs = [
    {
        question: "Which businesses do you work with?",
        answer:
            "Mainly D2C brands, e-commerce stores and product-based businesses. If your business has customers to answer, orders to manage or social channels to run, we can usually help.",
    },
    {
        question: "Where is your team, and what hours do you work?",
        answer:
            "Our team is based in Hyderabad, India. Our office is open Monday to Friday, 7 AM to 5 PM (EST) for enquiries, and support for your customers can run longer, up to 24/7, depending on what your business needs.",
    },
    {
        question: "How big will my team be?",
        answer:
            "It depends on your volume and the work you hand over. Many clients start small and add people as their business grows; we agree the right size with you before we begin.",
    },
    {
        question: "Do I need to buy new software?",
        answer:
            "No. We work inside the tools you already use, such as your helpdesk, store admin, inbox and social media accounts, so nothing changes for your customers.",
    },
    {
        question: "How do we get started?",
        answer:
            "Send us a message through the contact form. We'll set up a free consultation, agree a clear plan, train your team on your business and then go live. The steps are shown above.",
    },
    {
        question: "Can you handle support and marketing together?",
        answer:
            "Yes. One RiMax team can look after your customers, your daily operations and your social channels, so you don't have to manage three different providers.",
    },
];

/* ==================================
   COMPANY VALUES
================================== */

const values = [
    {
        icon: Handshake,
        title: "We do what we say",
        description:
            "Agreed tasks done on time, every day, with no chasing.",
    },
    {
        icon: HeartHandshake,
        title: "You always know what's happening",
        description:
            "Regular updates on the work, never silence.",
    },
    {
        icon: CheckCircle2,
        title: "Your customers come first",
        description:
            "We reply the way you would, in your brand's voice.",
    },
    {
        icon: TrendingUp,
        title: "Better every month",
        description:
            "We keep finding simpler, faster ways to do the work as you grow.",
    },
];

/* ==================================
   ABOUT COMPONENT
================================== */

/* asPage: true on the About page, where this heading is the page's main heading (h1) */
export default function About({ asPage = false }: { asPage?: boolean }) {
    const Heading = asPage ? "h1" : "h2";

    return (
        <section
            id="about"
            className="scroll-mt-24 overflow-hidden bg-gray-50 py-16 sm:py-20"
        >
            <div className="mx-auto max-w-7xl px-6">

                {/* ==================================
                    SECTION INTRODUCTION
                ================================== */}

                <div className="mx-auto mb-14 max-w-3xl text-center">

                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        About RiMax
                    </p>

                    <Heading className="mb-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Built for brands that grow{" "}
                        <span className="text-blue-700">
                            faster than their inbox
                        </span>
                    </Heading>

                    <p className="text-lg leading-8 text-gray-600">
                        RiMax is a Hyderabad-based team that runs customer
                        support, daily operations and marketing tasks for D2C
                        and e-commerce brands, inside your tools and in your
                        brand&apos;s voice.
                    </p>

                </div>

                {/* ==================================
                    OUR STORY + SUPPORT ILLUSTRATION
                ================================== */}

                <div className="mb-16 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">

                    {/* LEFT COLUMN - OUR STORY */}

                    <div>

                        <p className="mb-4 font-semibold uppercase tracking-widest text-blue-700">
                            Our Story
                        </p>

                        <h3 className="mb-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                            Why we started{" "}
                            <span className="text-blue-700">
                                RiMax
                            </span>
                        </h3>

                        <p className="mb-4 leading-8 text-gray-600">
                            Growing online brands all hit the same wall: orders
                            go up, and so do the emails, chats, returns and
                            listings. Founders end up answering tickets at
                            midnight instead of growing the business.
                        </p>

                        <p className="leading-8 text-gray-600">
                            We started RiMax to take that work on: a trained
                            team that learns how your business works and
                            handles it the way you would.
                        </p>

                    </div>

                    {/* RIGHT COLUMN - SUPPORT ILLUSTRATION */}

                    <figure className="mx-auto w-full max-w-lg">

                        <svg
                            viewBox="0 0 480 400"
                            className="h-auto w-full drop-shadow-md"
                            fontFamily="Arial, sans-serif"
                            role="img"
                            aria-label="Illustration of a customer support chat on a laptop, with headset, email, resolved and rating badges"
                        >
                            {/* background */}
                            <defs>
                                <clipPath id="about-illustration-bg">
                                    <rect x="0" y="0" width="480" height="400" rx="28"/>
                                </clipPath>
                            </defs>
                            <g clipPath="url(#about-illustration-bg)">
                                <rect x="0" y="0" width="480" height="400" fill="#eff6ff"/>
                                <circle cx="400" cy="70" r="90" fill="#dbeafe"/>
                                <circle cx="60" cy="350" r="70" fill="#dbeafe"/>
                            </g>

                            {/* laptop */}
                            <rect x="110" y="110" width="260" height="170" rx="12" fill="#1e3a8a"/>
                            <rect x="120" y="120" width="240" height="150" rx="6" fill="#ffffff"/>
                            <path d="M90 280 h300 l-18 22 h-264 z" fill="#1e40af"/>
                            <rect x="215" y="282" width="50" height="6" rx="3" fill="#93c5fd"/>

                            {/* chat window header */}
                            <rect x="120" y="120" width="240" height="26" rx="6" fill="#1d4ed8"/>
                            <rect x="120" y="134" width="240" height="12" fill="#1d4ed8"/>
                            <circle cx="136" cy="133" r="4" fill="#93c5fd"/>
                            <rect x="146" y="129" width="60" height="8" rx="4" fill="#bfdbfe"/>
                            <circle cx="346" cy="133" r="4" fill="#22c55e"/>

                            {/* customer message */}
                            <rect x="134" y="158" width="130" height="28" rx="10" fill="#f1f5f9"/>
                            <rect x="144" y="166" width="100" height="5" rx="2.5" fill="#94a3b8"/>
                            <rect x="144" y="175" width="70" height="5" rx="2.5" fill="#94a3b8"/>

                            {/* agent reply */}
                            <rect x="210" y="196" width="136" height="28" rx="10" fill="#1d4ed8"/>
                            <rect x="220" y="204" width="110" height="5" rx="2.5" fill="#bfdbfe"/>
                            <rect x="220" y="213" width="80" height="5" rx="2.5" fill="#bfdbfe"/>

                            {/* typing indicator */}
                            <rect x="134" y="234" width="50" height="22" rx="10" fill="#f1f5f9"/>
                            <circle cx="148" cy="245" r="3" fill="#64748b"/>
                            <circle cx="159" cy="245" r="3" fill="#94a3b8"/>
                            <circle cx="170" cy="245" r="3" fill="#cbd5e1"/>

                            {/* headset badge */}
                            <circle cx="98" cy="118" r="38" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2"/>
                            <path d="M78 122 v-6 a20 20 0 0 1 40 0 v6" fill="none" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round"/>
                            <rect x="72" y="116" width="11" height="18" rx="4" fill="#1d4ed8"/>
                            <rect x="113" y="116" width="11" height="18" rx="4" fill="#1d4ed8"/>
                            <path d="M118 134 q0 10 -14 10 h-6" fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
                            <circle cx="96" cy="144" r="4" fill="#f97316"/>

                            {/* email badge */}
                            <rect x="352" y="64" width="78" height="56" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2"/>
                            <rect x="368" y="78" width="46" height="30" rx="4" fill="#ffedd5" stroke="#f97316" strokeWidth="2.5"/>
                            <path d="M368 80 l23 16 l23 -16" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinejoin="round"/>

                            {/* rating badge */}
                            <rect x="330" y="300" width="120" height="48" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2"/>
                            <g fill="#f97316">
                                <path d="M350 314 l3.5 7 7.5 1 -5.5 5.2 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.2 7.5 -1 z"/>
                                <path d="M373 314 l3.5 7 7.5 1 -5.5 5.2 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.2 7.5 -1 z"/>
                                <path d="M396 314 l3.5 7 7.5 1 -5.5 5.2 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.2 7.5 -1 z"/>
                                <path d="M419 314 l3.5 7 7.5 1 -5.5 5.2 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.2 7.5 -1 z"/>
                            </g>

                            {/* resolved badge */}
                            <rect x="40" y="300" width="128" height="48" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2"/>
                            <circle cx="66" cy="324" r="13" fill="#dcfce7"/>
                            <path d="M59 324 l5 5 l9 -10" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <text x="86" y="329" fontSize="14" fontWeight="700" fill="#1e3a8a">Resolved</text>
                        </svg>

                        <figcaption className="mt-4 text-center text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Your Brand&apos;s Support Team
                        </figcaption>

                    </figure>

                </div>

                {/* ==================================
                    MISSION & VALUES
                ================================== */}

                <div className="mb-16">

                    <div className="mb-9 text-center">

                        <p className="mb-3 font-semibold uppercase tracking-widest text-blue-700">
                            What Drives Us
                        </p>

                        <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            How we{" "}
                            <span className="text-blue-700">
                                work with you
                            </span>
                        </h3>

                    </div>

                    {/* MISSION */}

                    <div className="mb-7 rounded-3xl bg-blue-700 p-7 text-white sm:p-9">

                        <h4 className="mb-3 text-2xl font-bold">
                            Our Mission
                        </h4>

                        <p className="max-w-4xl text-lg leading-8 text-blue-50">
                            Give every growing brand the back office of a
                            much bigger company, without the cost or the
                            hiring.
                        </p>

                    </div>

                    {/* VALUES */}

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {values.map((value) => {

                            const Icon = value.icon;

                            return (

                                <div
                                    key={value.title}
                                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                                >

                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">

                                        <Icon
                                            size={24}
                                            className="text-blue-700"
                                        />

                                    </div>

                                    <h4 className="mb-3 text-lg font-bold text-gray-900">
                                        {value.title}
                                    </h4>

                                    <p className="text-sm leading-7 text-gray-600">
                                        {value.description}
                                    </p>

                                </div>

                            );

                        })}

                    </div>

                </div>

                {/* ==================================
                    FAQ SECTION
                ================================== */}

                <div className="mx-auto max-w-7xl">

                    {/* FAQ HEADING */}

                    <div className="mb-8 text-center">

                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Learn More About Us
                        </p>

                        <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Frequently Asked{" "}
                            <span className="text-blue-700">
                                Questions
                            </span>
                        </h3>

                        <p className="mt-3 text-sm text-gray-600">
                            Quick answers to what clients ask us most.
                        </p>

                    </div>

                    {/* TWO-COLUMN FAQ GRID */}

                    <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2">

                        {faqs.map((faq, index) => (

                            <details
                                key={faq.question}
                                className="group min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-4 shadow-sm transition-all duration-300 hover:border-blue-200 open:border-blue-300 open:shadow-md"
                            >

                                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">

                                    <span className="flex min-w-0 items-start gap-3">

                                        <span className="shrink-0 font-bold text-blue-700">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="leading-6">
                                            {faq.question}
                                        </span>

                                    </span>

                                    <ChevronDown
                                        size={18}
                                        className="shrink-0 text-blue-700 transition-transform duration-300 group-open:rotate-180"
                                    />

                                </summary>

                                {/* EXPANDABLE ANSWER */}

                                <div className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                                    {faq.answer}
                                </div>

                            </details>

                        ))}

                    </div>

                </div>

            </div>
        </section>
    );
}