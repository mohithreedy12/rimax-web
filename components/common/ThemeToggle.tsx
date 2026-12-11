"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/* ==================================
   LIGHT / DARK SWITCH
   Adds or removes the "dark" class on <html> and remembers
   the visitor's choice. The first-visit default follows the
   visitor's device setting (see the script in app/layout.tsx).
================================== */

export default function ThemeToggle({ className = "" }: { className?: string }) {
    const [dark, setDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setDark(document.documentElement.classList.contains("dark"));
        setMounted(true);
    }, []);

    const toggle = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            /* storage blocked (private mode) - the switch still works for this visit */
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-blue-400 hover:text-blue-700 ${className}`}
        >
            {/* render a neutral icon until mounted, to avoid a mismatch flash */}
            {!mounted ? <Moon size={18} aria-hidden="true" /> : dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
    );
}