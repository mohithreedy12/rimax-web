import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
    ArrowRight,
    Briefcase,
    Headphones,
    Mail,
    Megaphone,
    MessageSquare,
    Share2,
} from "lucide-react";
import BrandWatermark from "@/components/common/BrandWatermark";

/* ==================================
   SERVICE TILES (rounded, swoosh hover)
   Light tiles in light mode, dark tiles in dark mode.
   Replaces the white service cards.
   Customer Support is the big tile (main service);
   Digital Marketing is the wide bar at the bottom.
================================== */

type Tile = {
    title: string;
    text: string;
    href: string;
    icon: LucideIcon;
    size: "wide" | "normal" | "full";
};

const tiles: Tile[] = [
    {
        title: "Customer Support",
        text: "Order updates, returns, refunds and product questions handled across every channel you use, in your brand's voice.",
        href: "/services/customer-support",
        icon: Headphones,
        size: "wide",
    },
    {
        title: "Live Chat Support",
        text: "Fast, friendly replies for website visitors while they're still ready to buy.",
        href: "/services/live-chat-support",
        icon: MessageSquare,
        size: "normal",
    },
    {
        title: "Email Support",
        text: "Every customer email answered, followed up and closed.",
        href: "/services/email-support",
        icon: Mail,
        size: "normal",
    },
    {
        title: "Business Operations",
        text: "Order processing, data entry, listings and daily admin.",
        href: "/services/business-operations",
        icon: Briefcase,
        size: "normal",
    },
    {
        title: "Social Media Management",
        text: "Content calendars, posting and community replies.",
        href: "/services/social-media-management",
        icon: Share2,
        size: "normal",
    },
    {
        title: "Digital Marketing",
        text: "Campaign setup, email marketing and reporting support that helps your business grow.",
        href: "/services/digital-marketing",
        icon: Megaphone,
        size: "full",
    },
];

/* The faint logo-style curve in the corner of each tile */
const swooshStyle: CSSProperties = {
    border: "2px solid transparent",
    background:
        "linear-gradient(#0000,#0000) padding-box, linear-gradient(135deg,#f9731600,#f97316 45%,#38bdf8) border-box",
    WebkitMask: "linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)",
    mask: "linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)",
};

type ServiceTilesProps = {
    /* true on the Services page: the heading becomes the page's main heading (h1) */
    asPage?: boolean;
    eyebrow?: string;
    title?: ReactNode;
    intro?: string;
};

export default function ServiceTiles({
                                         asPage = false,
                                         eyebrow = "Our services",
                                         title = (
                                             <>
                                                 Six ways we take work{" "}
                                                 <span className="bg-gradient-to-r from-orange-500 to-sky-400 bg-clip-text text-transparent">
                off your plate
            </span>
                                             </>
                                         ),
                                         intro = "Pick one service or combine several. Your RiMax team works in your tools, on your hours.",
                                     }: ServiceTilesProps) {
    const Heading = asPage ? "h1" : "h2";

    return (
        <section id="services" className="relative scroll-mt-24 overflow-hidden bg-gray-50 px-6 py-20 sm:py-24">
            {/* Big faint RiMax logo (Services page only) */}
            {asPage && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[700px]">
                    <BrandWatermark />
                </div>
            )}

            <div className="relative z-10 mx-auto max-w-7xl">

                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-orange-600">
                            {eyebrow}
                        </p>
                        <Heading className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
                            {title}
                        </Heading>
                    </div>
                    <p className="max-w-sm text-lg leading-7 text-gray-600">
                        {intro}
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {tiles.map((tile) => {
                        const Icon = tile.icon;
                        const full = tile.size === "full";
                        return (
                            <Link
                                key={tile.href}
                                href={tile.href}
                                className={`group relative flex overflow-hidden rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-400 hover:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.35)] ${
                                    tile.size === "wide" ? "md:col-span-2" : ""
                                } ${
                                    full
                                        ? "flex-col gap-0 md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8"
                                        : "min-h-[260px] flex-col"
                                }`}
                            >
                                {/* corner swoosh */}
                                <span
                                    aria-hidden="true"
                                    style={swooshStyle}
                                    className="pointer-events-none absolute -bottom-16 -right-14 h-64 w-64 rounded-full opacity-20 transition duration-500 group-hover:rotate-[-25deg] group-hover:scale-110 group-hover:opacity-90"
                                />

                                {/* icon */}
                                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition duration-300 group-hover:-rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                                    <Icon size={26} aria-hidden="true" />
                                </span>

                                <div className={full ? "mt-6 lg:mt-0" : "mt-auto pt-7"}>
                                    <h3 className="mb-2 text-2xl font-bold text-gray-900">{tile.title}</h3>
                                    <p className="max-w-xl leading-7 text-gray-600">{tile.text}</p>
                                </div>

                                {/* arrow button */}
                                <span
                                    aria-hidden="true"
                                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition duration-300 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white ${
                                        full ? "absolute right-6 top-6 lg:static lg:ml-auto" : "absolute right-6 top-6"
                                    }`}
                                >
                                    <ArrowRight size={18} className="transition duration-300 group-hover:-rotate-45" />
                                </span>
                            </Link>
                        );
                    })}
                </div>

                {/* Home page only: point to the full tools list on /services */}
                {!asPage && (
                    <div className="mt-10 text-center">
                        <Link
                            href="/services#tools"
                            className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:gap-3"
                        >
                            See the 40+ tools we work in
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </div>
                )}

            </div>
        </section>
    );
}