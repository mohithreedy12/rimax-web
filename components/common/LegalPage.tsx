import Link from "next/link";

/* ==================================
   LEGAL PAGE LAYOUT
   Shared by Privacy Policy, Terms of Service and Cookie Policy,
   so all three look the same. Each page passes its own sections.
================================== */

export type LegalSection = {
    title: string;
    body: string[];
    list?: string[];
    after?: string[];
};

const CONTACT_EMAIL = "contact@rimaxtech.com";

const related = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Trust & Security", href: "/trust-and-security" },
];

export default function LegalPage({
                                      title,
                                      lastUpdated,
                                      intro,
                                      sections,
                                      currentPath,
                                  }: {
    title: string;
    lastUpdated: string;
    intro: string;
    sections: LegalSection[];
    currentPath: string;
}) {
    return (
        <div className="bg-white">

            {/* HEADER */}
            <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-white">
                <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-700">
                        Legal
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 text-gray-600">
                        Last updated: {lastUpdated}
                    </p>
                </div>
            </section>

            {/* CONTENT */}
            <section className="mx-auto max-w-3xl px-6 py-12 sm:py-14">
                <p className="mb-10 text-lg leading-8 text-gray-700">
                    {intro}
                </p>

                <div className="space-y-10">
                    {sections.map((section) => (
                        <div key={section.title}>
                            <h2 className="mb-4 text-2xl font-bold text-gray-900">
                                {section.title}
                            </h2>
                            <div className="space-y-4 leading-8 text-gray-700">
                                {section.body.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                                {section.list && (
                                    <ul className="list-disc space-y-2 pl-6">
                                        {section.list.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                )}
                                {section.after?.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Questions + links to the other policies */}
                <div className="mt-12 rounded-2xl bg-blue-50 p-6">
                    <p className="leading-7 text-gray-700">
                        Questions? Email{" "}
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-semibold text-blue-700 hover:underline"
                        >
                            {CONTACT_EMAIL}
                        </a>{" "}
                        or{" "}
                        <Link
                            href="/contact"
                            className="font-semibold text-blue-700 hover:underline"
                        >
                            use our contact form
                        </Link>
                        .
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {related
                            .filter((page) => page.href !== currentPath)
                            .map((page) => (
                                <Link
                                    key={page.href}
                                    href={page.href}
                                    className="font-semibold text-blue-700 hover:underline"
                                >
                                    {page.label} →
                                </Link>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
