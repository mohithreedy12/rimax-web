"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";
import { BOOKING_URL } from "@/lib/booking";

/* Each menu item opens its own page.
   "Why RiMax" and "Our Process" now live on the About page. */
const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },

    // Temporarily hidden until RiMax expands
    // { label: "Industries", href: "/industries" },

    { label: "Contact", href: "/contact" },
];

/* Shown in the Services dropdown (desktop) and under Services (phone menu) */
const serviceLinks = [
    { label: "Live Chat Support", href: "/services/live-chat-support" },
    { label: "Email Support", href: "/services/email-support" },
    { label: "Customer Support", href: "/services/customer-support" },
    { label: "Business Operations", href: "/services/business-operations" },
    { label: "Social Media Management", href: "/services/social-media-management" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    /* true for the current page, and for /services/... detail pages under Services */
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

    const closeMenu = () => setIsOpen(false);

    /* Clicking a link to the page you're already on (e.g. the logo or
       "Home" while on the home page) doesn't move by default.
       Scroll smoothly back to the top instead. */
    const handleNavClick = (href: string) => {
        closeMenu();
        /* close the Services dropdown after a click (it stays open while a link has focus) */
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        if (pathname === href) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">

                <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-4 lg:h-[76px] lg:px-8 xl:px-12">

                    {/* Logo: navy version in light mode, white version in dark mode */}

                    <Link
                        href="/"
                        className="flex items-center"
                        aria-label="RiMax home"
                        onClick={() => handleNavClick("/")}
                    >
                        <Image
                            src="/logos/rimax-logo.svg"
                            alt="RiMax"
                            width={110}
                            height={44}
                            unoptimized
                            priority
                            className="logo-for-light h-10 w-auto lg:h-12"
                        />
                        <Image
                            src="/logos/rimax-logo-dark.svg"
                            alt="RiMax"
                            width={110}
                            height={44}
                            unoptimized
                            priority
                            className="logo-for-dark h-10 w-auto lg:h-12"
                        />
                    </Link>

                    {/* Right side: menu + light/dark button + "Talk to us" (desktop), or menu button (mobile) */}

                    <div className="flex items-center gap-2 lg:gap-8">

                        {/* Desktop menu: small, clean, underline on the current page */}
                        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
                            {menuItems.map((item) => {
                                const linkClass = `relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[15px] font-medium transition-colors hover:text-blue-700 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-current after:transition-transform after:duration-300 ${
                                    isActive(item.href)
                                        ? "text-gray-900 after:scale-x-100"
                                        : "text-gray-600 after:scale-x-0 hover:after:scale-x-100"
                                }`;

                                /* Services: opens a dropdown on hover or keyboard focus */
                                if (item.href === "/services") {
                                    return (
                                        <div key={item.label} className="group relative">
                                            <Link
                                                href={item.href}
                                                onClick={() => handleNavClick(item.href)}
                                                aria-current={isActive(item.href) ? "page" : undefined}
                                                aria-haspopup="true"
                                                className={linkClass}
                                            >
                                                {item.label}
                                                <ChevronDown
                                                    size={15}
                                                    aria-hidden="true"
                                                    className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                                                />
                                            </Link>

                                            {/* pt-3 keeps the mouse "inside" while moving down to the panel */}
                                            <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                                                <ul className="rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">
                                                    {serviceLinks.map((service) => (
                                                        <li key={service.href}>
                                                            <Link
                                                                href={service.href}
                                                                onClick={() => handleNavClick(service.href)}
                                                                aria-current={pathname === service.href ? "page" : undefined}
                                                                className={`block rounded-xl px-4 py-2.5 text-[15px] transition hover:bg-blue-50 hover:text-blue-700 ${
                                                                    pathname === service.href
                                                                        ? "bg-blue-50 font-semibold text-blue-700"
                                                                        : "text-gray-700"
                                                                }`}
                                                            >
                                                                {service.label}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => handleNavClick(item.href)}
                                        aria-current={isActive(item.href) ? "page" : undefined}
                                        className={linkClass}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <ThemeToggle />

                        {/* Book a call (opens the Google Calendar booking page).
                            Shown on wide screens only, so the menu doesn't feel crowded */}
                        <a
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden whitespace-nowrap rounded-full border border-blue-700 px-5 py-2.5 text-[15px] font-semibold text-blue-700 transition hover:bg-blue-50 xl:block"
                        >
                            Book a call
                        </a>

                        <Link
                            href="/contact"
                            onClick={() => handleNavClick("/contact")}
                            className="hidden whitespace-nowrap rounded-full bg-blue-700 px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-blue-800 lg:block"
                        >
                            Talk to us
                        </Link>

                        <button
                            type="button"
                            aria-label={isOpen ? "Close Menu" : "Open Menu"}
                            aria-expanded={isOpen}
                            onClick={() => setIsOpen(!isOpen)}
                            className="mr-1 rounded-lg p-2 text-gray-700 lg:hidden"
                        >
                            {isOpen ? <X size={30} /> : <Menu size={30} />}
                        </button>

                    </div>

                </div>

            </header>

            {/* Mobile Menu */}

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                        onClick={closeMenu}
                    />

                    <div className="fixed left-0 right-0 top-16 z-50 border-t border-gray-200 bg-white shadow-xl lg:hidden">

                        <div className="flex max-h-[calc(100vh-4rem)] flex-col overflow-y-auto p-5">

                            {menuItems.map((item) => (
                                <div key={item.label} className="flex flex-col">
                                    <Link
                                        href={item.href}
                                        onClick={() => handleNavClick(item.href)}
                                        aria-current={isActive(item.href) ? "page" : undefined}
                                        className={`rounded-lg px-4 py-4 transition hover:bg-blue-50 hover:text-blue-700 ${
                                            isActive(item.href) ? "bg-blue-50 font-semibold text-blue-700" : "text-gray-700"
                                        }`}
                                    >
                                        {item.label}
                                    </Link>

                                    {/* the 6 services, smaller, under "Services" */}
                                    {item.href === "/services" && (
                                        <div className="mb-2 ml-4 flex flex-col border-l border-gray-200 pl-2">
                                            {serviceLinks.map((service) => (
                                                <Link
                                                    key={service.href}
                                                    href={service.href}
                                                    onClick={() => handleNavClick(service.href)}
                                                    aria-current={pathname === service.href ? "page" : undefined}
                                                    className={`rounded-lg px-4 py-2.5 text-sm transition hover:bg-blue-50 hover:text-blue-700 ${
                                                        pathname === service.href ? "font-semibold text-blue-700" : "text-gray-600"
                                                    }`}
                                                >
                                                    {service.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            <Link
                                href="/contact"
                                onClick={() => handleNavClick("/contact")}
                                className="mt-4 rounded-xl bg-blue-700 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
                            >
                                Talk to us
                            </Link>

                            <a
                                href={BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="mt-3 rounded-xl border border-blue-700 py-3 text-center font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                Book a 30-minute call
                            </a>

                        </div>

                    </div>
                </>
            )}
        </>
    );
}