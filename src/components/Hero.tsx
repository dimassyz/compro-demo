import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/src/lib/dictionaries";
import type { Locale } from "@/src/lib/i18n-config";

interface HeroProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Hero({ dictionary, lang }: HeroProps) {
  return (
    <section className="relative w-full bg-slate-950 overflow-hidden">
      {/* ===== BACKGROUND IMAGE - Full Width ===== */}
      <div className="absolute inset-0">
        <Image
          src="/images/sekam.png"
          alt="Premium Rice Husk Ash - High Silica Content"
          fill
          priority
          className="object-cover object-right lg:object-center"
          sizes="100vw"
        />
        
        {/* Gradient Overlay - Fades from left to allow text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              to right,
              rgba(2, 6, 23, 1) 0%,
              rgba(2, 6, 23, 0.95) 25%,
              rgba(2, 6, 23, 0.7) 45%,
              rgba(2, 6, 23, 0.3) 65%,
              rgba(2, 6, 23, 0.1) 80%,
              transparent 100%
            )`
          }}
        />
        
        {/* Top Fade */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              to bottom,
              rgba(2, 6, 23, 0.6) 0%,
              transparent 30%
            )`
          }}
        />
        
        {/* Bottom Fade */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              to top,
              rgba(2, 6, 23, 0.8) 0%,
              rgba(2, 6, 23, 0.3) 15%,
              transparent 30%
            )`
          }}
        />
      </div>

      {/* ===== CONTENT - Text overlaid on gradient ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-xl bg-slate-900/90 backdrop-blur-sm border border-slate-700/50 shadow-2xl shadow-black/50 rounded-2xl p-8 lg:p-10">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-full px-4 py-2 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-xs text-slate-400 font-medium tracking-wide uppercase">
              ISO Certified • Premium Grade
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading font-bold text-4xl sm:text-5xl xl:text-6xl text-white leading-[1.1] tracking-tight">
            {dictionary.hero.headline}
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-lg text-slate-300 leading-relaxed mt-6 max-w-lg">
            {dictionary.hero.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start gap-4 mt-10">
            {/* Primary CTA */}
            <Link href={`/${lang}/product`}>
              <button className="group inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold text-base px-7 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                {dictionary.hero.cta}
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </Link>

            {/* Secondary CTA */}
            <Link href={`/${lang}/contact`}>
              <button className="inline-flex items-center justify-center gap-2 border border-slate-600 text-slate-200 hover:border-slate-400 hover:text-white font-medium text-base px-7 py-4 rounded-xl transition-all duration-300 backdrop-blur-sm">
                {dictionary.hero.ctaSecondary}
              </button>
            </Link>
          </div>

          {/* Trust Stats */}
          <div className="mt-12 pt-8 border-t border-slate-700/50">
            <div className="flex flex-wrap items-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-100 font-heading">10+</span>
                <span className="text-xs leading-tight">Years<br/>Experience</span>
              </div>
              <div className="w-px h-8 bg-slate-600/50" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-100 font-heading">15+</span>
                <span className="text-xs leading-tight">Countries<br/>Served</span>
              </div>
              <div className="w-px h-8 bg-slate-600/50" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-100 font-heading">500+</span>
                <span className="text-xs leading-tight">Tons<br/>Monthly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
