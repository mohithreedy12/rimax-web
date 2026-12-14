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
        question: "How did RiMax Technologies start?",
        answer:
            "RiMax started after seeing how many growing brands struggled to manage customer support, daily operations, and marketing at the same time. We set out to be a reliable partner that takes on these responsibilities, so businesses can focus on growth.",
    },
    {
        question: "Why was RiMax established?",
        answer:
            "RiMax was established to help existing D2C brands, e-commerce businesses, and other growing companies reach their maximum potential. We understand that managing customer support, daily operations, and marketing can take valuable time away from business growth. Our goal is to take these responsibilities off our clients’ shoulders so they can focus on building and scaling their businesses.",
    },
    {
        question: "What does RiMax believe in?",
        answer:
            "We believe every business deserves the opportunity to grow without being held back by operational challenges. We value reliability, transparency, customer satisfaction, continuous improvement, and long-term partnerships. Our success is measured by the growth and success of the businesses we support.",
    },
    {
        question: "How does RiMax manage client operations?",
        answer:
            "We work as an extension of our clients’ teams. After understanding each business’s requirements, workflows, and goals, we develop a structured approach to managing customer support and other agreed operational responsibilities. We focus on clear communication, consistent service delivery, and regular performance monitoring.",
    },
    {
        question: "Where is the RiMax team based?",
        answer:
            "RiMax Technologies operates remotely from its own dedicated setup in India. Our remote delivery model allows us to support businesses efficiently while maintaining structured workflows, communication, and service quality.",
    },
    {
        question: "Which businesses does RiMax work with?",
        answer:
            "We primarily focus on D2C brands, e-commerce businesses, and product-based companies. We also work with other businesses looking to improve their customer experience, streamline operations, and strengthen their digital presence.",
    },
    {
        question: "What services does RiMax offer?",
        answer:
            "RiMax provides customer support and business operations services, along with digital marketing solutions. Our services include customer query management, order-related support, social media management, content creation, brand promotions, advertising creatives, and digital marketing support.",
    },
    {
        question: "Can RiMax handle both customer support and marketing?",
        answer:
            "Yes. We aim to provide businesses with a reliable partner for both customer experience and marketing support. This helps businesses reduce the burden of managing multiple service providers while keeping their operations and brand communication more coordinated.",
    },
    {
        question: "How does RiMax get started with a new client?",
        answer:
            "We begin by understanding your business, customer base, operational challenges, and growth objectives. Based on your requirements, we discuss the right services, define responsibilities, establish workflows, and create a plan to begin working together.",
    },
    {
        question: "Why should a business choose RiMax?",
        answer:
            "RiMax focuses on understanding your business rather than offering one-size-fits-all solutions. We aim to become a dependable extension of your team, helping you manage essential operations, improve customer experiences, and create more room for business growth.",
    },
];

/* ==================================
   COMPANY VALUES
================================== */

const values = [
    {
        icon: Handshake,
        title: "Reliability",
        description:
            "Dependable operational support built around your business needs.",
    },
    {
        icon: HeartHandshake,
        title: "Transparency",
        description:
            "Clear communication and long-term relationships based on trust.",
    },
    {
        icon: CheckCircle2,
        title: "Customer Satisfaction",
        description:
            "A commitment to delivering better customer experiences.",
    },
    {
        icon: TrendingUp,
        title: "Continuous Improvement",
        description:
            "Improving workflows and service delivery as your business grows.",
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
                        About RiMax Technologies
                    </p>

                    <Heading className="mb-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Get to Know{" "}
                        <span className="text-blue-700">
                            RiMax
                        </span>
                    </Heading>

                    <p className="text-lg leading-8 text-gray-600">
                        Helping businesses reach their maximum potential
                        through reliable operational support, exceptional
                        customer experiences, and effective digital solutions.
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
                            Your Growth Is at the Heart of{" "}
                            <span className="text-blue-700">
                                What We Do.
                            </span>
                        </h3>

                        <p className="mb-4 leading-8 text-gray-600">
                            RiMax Technologies was founded with a shared
                            vision of helping businesses grow through reliable
                            operational support and effective digital solutions.
                        </p>

                        <p className="mb-4 leading-8 text-gray-600">
                            We established RiMax to help D2C brands,
                            e-commerce businesses, and growing companies
                            reach their maximum potential.
                        </p>

                        <p className="leading-8 text-gray-600">
                            By supporting customer service, daily operations,
                            and digital marketing, we aim to take essential
                            responsibilities off our clients&apos; shoulders
                            so they can focus on building and scaling
                            their businesses.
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
                            Our Mission &{" "}
                            <span className="text-blue-700">
                                Values
                            </span>
                        </h3>

                    </div>

                    {/* MISSION */}

                    <div className="mb-7 rounded-3xl bg-blue-700 p-7 text-white sm:p-9">

                        <h4 className="mb-3 text-2xl font-bold">
                            Our Mission
                        </h4>

                        <p className="max-w-4xl text-lg leading-8 text-blue-50">
                            To help growing businesses focus on expansion
                            by providing reliable customer support,
                            structured business operations, and
                            effective digital marketing solutions.
                            We aim to build lasting partnerships
                            that support sustainable business growth.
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
                            Everything you need to know about
                            RiMax Technologies and how we work.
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