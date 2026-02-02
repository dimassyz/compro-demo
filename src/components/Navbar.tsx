"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import clsx from "clsx";
import type { Dictionary } from "@/src/lib/dictionaries";
import type { Locale } from "@/src/lib/i18n-config";

interface NavbarProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Navbar({ dictionary, lang }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${lang}`, label: dictionary.nav.home },
    { href: `/${lang}/about`, label: dictionary.nav.about },
    { href: `/${lang}/product`, label: dictionary.nav.product },
    { href: `/${lang}/contact`, label: dictionary.nav.contact },
  ];

  // Get the path without the language prefix
  const pathWithoutLang = pathname.replace(`/${lang}`, "") || "";
  
  // Generate correct links for each language
  const enHref = `/en${pathWithoutLang}`;
  const idHref = `/id${pathWithoutLang}`;

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/10 border-b border-slate-800"
          : "bg-slate-900/80 backdrop-blur-md"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href={`/${lang}`}
            className="text-xl font-bold tracking-tight text-slate-50 transition-colors hover:text-amber-400 font-heading"
          >
            <span className="text-amber-500">PT</span> JAYA ABADI
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-sm font-medium transition-colors relative group",
                  pathname === link.href
                    ? "text-amber-500"
                    : "text-slate-300 hover:text-slate-50"
                )}
              >
                {link.label}
                <span
                  className={clsx(
                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full",
                    pathname === link.href && "w-full"
                  )}
                />
              </Link>
            ))}

            {/* Language Switcher - FIXED */}
            <div className="flex items-center gap-2 text-sm font-medium text-slate-400 border-l border-slate-700 pl-6 ml-2">
              <Link
                href={enHref}
                className={clsx(
                  "transition-colors px-2 py-1 rounded",
                  lang === "en"
                    ? "text-amber-500 bg-amber-500/10"
                    : "text-slate-400 hover:text-slate-50"
                )}
              >
                EN
              </Link>
              <span className="text-slate-600">|</span>
              <Link
                href={idHref}
                className={clsx(
                  "transition-colors px-2 py-1 rounded",
                  lang === "id"
                    ? "text-amber-500 bg-amber-500/10"
                    : "text-slate-400 hover:text-slate-50"
                )}
              >
                ID
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={clsx(
            "md:hidden overflow-hidden transition-all duration-300",
            isMobileMenuOpen ? "max-h-80 pb-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-1 pt-2 bg-slate-900/95 rounded-lg border border-slate-800">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "px-4 py-3 text-sm font-medium transition-colors rounded",
                  pathname === link.href
                    ? "text-amber-500 bg-amber-500/10"
                    : "text-slate-300 hover:text-slate-50 hover:bg-slate-800"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Language Switcher - FIXED */}
            <div className="flex items-center gap-2 px-4 py-3 text-sm font-medium border-t border-slate-800 mt-2">
              <span className="text-slate-500 mr-2">Language:</span>
              <Link
                href={enHref}
                className={clsx(
                  "px-3 py-1 rounded transition-colors",
                  lang === "en"
                    ? "text-amber-500 bg-amber-500/10"
                    : "text-slate-400 hover:text-slate-50"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                EN
              </Link>
              <Link
                href={idHref}
                className={clsx(
                  "px-3 py-1 rounded transition-colors",
                  lang === "id"
                    ? "text-amber-500 bg-amber-500/10"
                    : "text-slate-400 hover:text-slate-50"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ID
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
