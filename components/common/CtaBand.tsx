import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* ==================================
   CALL-TO-ACTION BAND
   Short "talk to us" strip at the bottom of the
   About and Services pages. Sends visitors to /contact.
================================== */

export default function CtaBand({
                                    title = "Ready to grow with RiMax?",
                                    text = "Tell us what your business needs and we'll suggest the right support setup, with no obligation.",
                                }: {
    title?: string;
    text?: string;
}) {
    return (
        <section className="bg-white px-4 py-16 lg:px-8 lg:py-20">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-3xl bg-blue-700 px-6 py-12 text-center shadow-xl sm:px-12">
                <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
                <p className="max-w-2xl text-lg text-blue-100">{text}</p>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                    Get Free Consultation
                    <ArrowRight size={18} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}