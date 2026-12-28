import { ChevronDown } from "lucide-react";

/* ==================================
   ABOUT PAGE FAQ DATA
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
            "Send us a message or book a 30-minute call. After a free consultation, we agree a clear plan, run a 1-week free trial on one service, then a 1-month pilot before scaling up. The steps are shown above.",
    },
    {
        question: "Do I have to sign a long contract?",
        answer:
            "No. You start with a 1-week free trial and a 1-month pilot. After that, plans are month-to-month, and you can cancel any time with 30 days' notice.",
    },
    {
        question: "Which languages does your team speak?",
        answer:
            "Our team speaks fluent English and Hindi, and Telugu too. Most of our client work is in English.",
    },
    {
        question: "Can you handle support and marketing together?",
        answer:
            "Yes. One RiMax team can look after your customers, your daily operations and your social channels, so you don't have to manage three different providers.",
    },
];

/* ==================================
   FAQ (About page, near the bottom)
================================== */

export default function AboutFaq() {
    return (
        <section id="faq" className="scroll-mt-24 bg-gray-50 px-6 py-16 sm:py-20">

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

        </section>
    );
}