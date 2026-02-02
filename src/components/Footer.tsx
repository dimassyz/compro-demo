import Link from "next/link";
import type { Dictionary } from "@/src/lib/dictionaries";
import type { Locale } from "@/src/lib/i18n-config";

interface FooterProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Footer({ dictionary, lang }: FooterProps) {
  const navLinks = [
    { href: `/${lang}`, label: dictionary.nav.home },
    { href: `/${lang}/about`, label: dictionary.nav.about },
    { href: `/${lang}/product`, label: dictionary.nav.product },
    { href: `/${lang}/contact`, label: dictionary.nav.contact },
  ];

  const supportLinks = [
    { href: `/${lang}/legal/privacy`, label: dictionary.footer.privacy },
    { href: `/${lang}/legal/terms`, label: dictionary.footer.terms },
    { href: `/${lang}/contact`, label: dictionary.footer.help },
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: Brand (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <Link href={`/${lang}`} className="text-2xl font-bold tracking-tight block font-heading">
              <span className="text-amber-500">PT</span> JAYA ABADI
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {dictionary.footer.tagline}
            </p>
            <div className="text-sm text-slate-500">
              <p>Jl. Industri Raya No. 88</p>
              <p>Surabaya Industrial Estate, East Java</p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">
              {dictionary.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Support (2 cols) */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">
              {dictionary.footer.support}
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">
              {dictionary.footer.contact}
            </h3>
            <div className="space-y-4 text-sm">
              <a
                href="mailto:info@rhaexport.com"
                className="block text-slate-300 hover:text-amber-500 transition-colors"
              >
                info@rhaexport.com
              </a>
              <a
                href="tel:+6281234567890"
                className="block text-slate-300 hover:text-amber-500 transition-colors"
              >
                +62 812-3456-7890
              </a>

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-600 text-sm">
          {dictionary.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
