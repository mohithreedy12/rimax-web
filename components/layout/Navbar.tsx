"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";

/* Each menu item opens its own page.
   "Why RiMax" and "Our Process" now live on the About page. */
const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },

    // Temporarily hidden until RiMax expands
    // { label: "Industries", href: "/industries" },

    { label: "Contact", href: "/contact" },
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
        if (pathname === href) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">

                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-[76px] lg:px-8">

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
                            {menuItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => handleNavClick(item.href)}
                                    aria-current={isActive(item.href) ? "page" : undefined}
                                    className={`relative whitespace-nowrap py-2 text-[15px] font-medium transition-colors hover:text-blue-700 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-current after:transition-transform after:duration-300 ${
                                        isActive(item.href)
                                            ? "text-gray-900 after:scale-x-100"
                                            : "text-gray-600 after:scale-x-0 hover:after:scale-x-100"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <ThemeToggle />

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
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => handleNavClick(item.href)}
                                    aria-current={isActive(item.href) ? "page" : undefined}
                                    className={`rounded-lg px-4 py-4 transition hover:bg-blue-50 hover:text-blue-700 ${
                                        isActive(item.href) ? "bg-blue-50 font-semibold text-blue-700" : "text-gray-700"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <Link
                                href="/contact"
                                onClick={() => handleNavClick("/contact")}
                                className="mt-4 rounded-xl bg-blue-700 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
                            >
                                Get Free Consultation
                            </Link>

                        </div>

                    </div>
                </>
            )}
        </>
    );
}