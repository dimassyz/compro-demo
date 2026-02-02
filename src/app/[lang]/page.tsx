import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Globe, Factory } from "lucide-react";
import { getDictionary, type Locale, locales, defaultLocale } from "@/src/lib/dictionaries";
import { Button, Hero } from "@/src/components";

export default async function HomePage(props: PageProps<"/[lang]">) {
  const { lang } = await props.params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <Hero dictionary={dictionary} lang={validLang} />

      {/* ===== TRUST/INTRO SECTION ===== */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                {dictionary.trust.title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {dictionary.trust.description}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Shield size={18} className="text-amber-500" />
                  <span>Quality Assured</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Globe size={18} className="text-amber-500" />
                  <span>Global Shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Factory size={18} className="text-amber-500" />
                  <span>Modern Facility</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 lg:gap-6">
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="text-3xl lg:text-4xl font-bold text-amber-500 mb-2">
                  {dictionary.trust.stat1Value}
                </div>
                <div className="text-sm text-slate-600">
                  {dictionary.trust.stat1Label}
                </div>
              </div>
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="text-3xl lg:text-4xl font-bold text-amber-500 mb-2">
                  {dictionary.trust.stat2Value}
                </div>
                <div className="text-sm text-slate-600">
                  {dictionary.trust.stat2Label}
                </div>
              </div>
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="text-3xl lg:text-4xl font-bold text-amber-500 mb-2">
                  {dictionary.trust.stat3Value}
                </div>
                <div className="text-sm text-slate-600">
                  {dictionary.trust.stat3Label}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCT TEASER SECTION ===== */}
      <section className="py-20 lg:py-32 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {dictionary.product.title}
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full" />
          </div>

          {/* Product Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
              <div className="grid md:grid-cols-2">
                {/* Product Technical Snapshot */}
                <div className="relative min-h-[300px] md:min-h-[400px] bg-slate-900 flex flex-col items-center justify-center p-8 text-center overflow-hidden group">
                  {/* Technical Pattern Overlay - Blueprint Grid */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '40px 40px'
                    }}
                  />
                  
                  {/* Radial Vignette */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at center, transparent 30%, rgba(15, 23, 42, 0.8) 100%)'
                    }}
                  />
                  
                  <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
                    {/* Key Stat */}
                    <div className="text-7xl sm:text-8xl font-heading font-extrabold text-amber-500 tracking-tighter leading-none mb-2">
                       90<span className="text-5xl sm:text-6xl align-top text-amber-500/80 -ml-1">%+</span>
                    </div>
                    
                    {/* Label */}
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
                      SiO₂ Content
                    </h3>
                    
                    {/* Decorative Line */}
                    <div className="w-16 h-1 bg-slate-700 mx-auto my-6" />
                    
                    {/* Subtitle */}
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-[0.2em]">
                      Premium Export Grade
                    </p>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-8 lg:p-10">
                  <h3 className="font-heading text-2xl font-bold text-slate-900 mb-4">
                    {dictionary.product.subtitle}
                  </h3>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {dictionary.product.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        {dictionary.product.spec1Label}
                      </div>
                      <div className="text-xl font-bold text-amber-500">
                        {dictionary.product.spec1Value}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        {dictionary.product.spec2Label}
                      </div>
                      <div className="text-xl font-bold text-amber-500">
                        {dictionary.product.spec2Value}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        {dictionary.product.spec3Label}
                      </div>
                      <div className="text-xl font-bold text-amber-500">
                        {dictionary.product.spec3Value}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        {dictionary.product.spec4Label}
                      </div>
                      <div className="text-xl font-bold text-amber-500">
                        {dictionary.product.spec4Value}
                      </div>
                    </div>
                  </div>

                  <Link href={`/${validLang}/product`}>
                    <Button className="w-full group">
                      {dictionary.product.cta}
                      <ArrowRight
                        size={18}
                        className="ml-2 transition-transform group-hover:translate-x-1"
                      />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
        {/* Industrial Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-500/10 blur-[100px] rounded-full" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-50 mb-6">
            {dictionary.cta.title}
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            {dictionary.cta.description}
          </p>
          
          <a
            href={`https://wa.me/6281234567890?text=${encodeURIComponent(
              dictionary.whatsapp.message
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="group inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
              {dictionary.cta.button}
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </a>
        </div>
      </section>
    </>
  );
}
