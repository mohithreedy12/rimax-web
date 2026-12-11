"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";

const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },

    // Temporarily hidden until RiMax expands
    // { label: "Industries", href: "/#industries" },

    { label: "Why RiMax", href: "/#why-rimax" },
    { label: "Our Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">

                <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:h-[68px] lg:px-8">

                    {/* Logo: navy version in light mode, white version in dark mode */}

                    <Link
                        href="/"
                        className="flex items-center"
                        aria-label="RiMax home"
                        onClick={closeMenu}
                    >
                        <Image
                            src="/logos/rimax-logo.svg"
                            alt="RiMax"
                            width={110}
                            height={44}
                            unoptimized
                            priority
                            className="logo-for-light h-9 w-auto lg:h-11"
                        />
                        <Image
                            src="/logos/rimax-logo-dark.svg"
                            alt="RiMax"
                            width={110}
                            height={44}
                            unoptimized
                            priority
                            className="logo-for-dark h-9 w-auto lg:h-11"
                        />
                    </Link>

                    {/* Desktop Navigation */}

                    <nav className="hidden items-center gap-8 lg:flex">

                        {menuItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="whitespace-nowrap font-medium text-gray-700 transition-colors hover:text-blue-700"
                            >
                                {item.label}
                            </Link>
                        ))}

                    </nav>

                    {/* Right side: light/dark button + CTA (desktop) or menu button (mobile) */}

                    <div className="flex items-center gap-2 lg:gap-4">

                        <ThemeToggle />

                        <Link
                            href="/#contact"
                            className="hidden whitespace-nowrap rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 lg:block"
                        >
                            Get Free Consultation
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

                    <div className="fixed left-0 right-0 top-14 z-50 border-t border-gray-200 bg-white shadow-xl lg:hidden">

                        <div className="flex max-h-[calc(100vh-3.5rem)] flex-col overflow-y-auto p-5">

                            {menuItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={closeMenu}
                                    className="rounded-lg px-4 py-4 text-gray-700 transition hover:bg-blue-50 hover:text-blue-700"
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <Link
                                href="/#contact"
                                onClick={closeMenu}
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