import { CheckCircle2 } from "lucide-react";
import HeroChatCard from "./HeroChatCard";

/* Short, honest facts shown under the buttons */
const quickFacts = [
    "Free consultation",
    "Team size based on your needs",
    "Works inside your tools",
    "Support up to 24/7",
];

export default function Hero() {
    return (
        <section
            id="home"
            className="scroll-mt-24 relative overflow-hidden bg-white"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-100 opacity-50 blur-3xl"></div>

                <div className="absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-orange-100 opacity-40 blur-3xl"></div>

                <div className="absolute bottom-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-100 opacity-40 blur-3xl"></div>
            </div>

            {/* Big, very faint RiMax logo in the background.
                Navy version in light mode, white version in dark mode. */}
            <img
                src="/logos/rimax-icon.svg"
                alt=""
                aria-hidden="true"
                className="logo-for-light pointer-events-none absolute left-1/2 top-1/2 w-[700px] max-w-none -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.08] sm:w-[900px] lg:w-[1100px]"
            />
            <img
                src="/logos/rimax-icon-dark.svg"
                alt=""
                aria-hidden="true"
                className="logo-for-dark pointer-events-none absolute left-1/2 top-1/2 w-[700px] max-w-none -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06] sm:w-[900px] lg:w-[1100px]"
            />

            <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-7xl flex-col items-center justify-between gap-12 px-6 py-16 lg:flex-row">
                {/* Left Side */}
                <div className="max-w-xl">

                    {/* What we are, in a few words */}
                    <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        Outsourced support &amp; operations
                    </p>

                    {/* Says plainly what RiMax does and for whom */}
                    <h1 className="mb-8 text-3xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Customer support &amp; operations teams{" "}
                        <span className="text-blue-700">
                            for growing businesses.
                        </span>
                    </h1>

                    <p className="mb-10 text-lg leading-9 text-gray-600">
                        A dedicated RiMax team handles your customer chats,
                        emails, orders and daily admin, so you can focus on
                        growing your business.
                    </p>

                    <div className="flex flex-wrap gap-5">

                        {/* Get Free Consultation */}
                        <a
                            href="#contact"
                            className="rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
                        >
                            Get Free Consultation
                        </a>

                        {/* Explore Services */}
                        <a
                            href="#services"
                            className="rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-800 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:text-blue-700 hover:shadow-lg"
                        >
                            Explore Services
                        </a>

                    </div>

                    {/* Quick facts */}
                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
                        {quickFacts.map((fact) => (
                            <li key={fact} className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="shrink-0 text-emerald-600"
                                    aria-hidden="true"
                                />
                                {fact}
                            </li>
                        ))}
                    </ul>

                </div>

                {/* Right Side */}
                <div className="relative w-full max-w-xl">
                    <HeroChatCard />
                </div>

            </div>
        </section>
    );
}