import { getDictionary, type Locale, locales, defaultLocale } from "@/src/lib/dictionaries";
import { Globe, Target, ShieldCheck, Award, Leaf, Building2, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

interface PageProps {
  params: {
    lang: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: `About PT Jaya Abadi | RHA Export (${lang.toUpperCase()})`,
    description: "PT Jaya Abadi - Leading Exporter of Sustainable Rice Husk Ash from Indonesia. Vision, Mission, and Core Values.",
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);
  const t = dictionary.aboutPage;

  return (
    <main className="bg-slate-950 min-h-screen text-slate-200">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-40 pb-20 px-6 lg:px-8 bg-slate-950 border-b border-slate-900 overflow-hidden">
        {/* New Industrial Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/industry-bg.png"
            alt="Industrial Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          {/* Heavy Overlay for Text Readability */}
          {/* Lighter Overlay for better background visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/60 to-slate-950/30" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm border border-slate-700 text-amber-500 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Corporate Profile
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      {/* ===== CORPORATE PROFILE ===== */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24 border-b border-slate-900/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-slate-900 rounded-xl text-slate-300">
                <Building2 size={32} />
              </div>
              <h2 className="text-3xl font-bold text-white font-heading">{t.profile.title}</h2>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              {t.profile.text}
            </p>
            <div className="flex gap-6 mt-8">
              <div>
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider mt-1">Legal Entity</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">East Java</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider mt-1">Base of Ops</div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800/50">
            <Image
              src="/images/about-hands-ash.png"
              alt="PT Jaya Abadi Quality Control - Hands holding Rice Husk Ash"
              fill
              style={{ objectFit: "cover" }}
              className="hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* ===== VISION & MISSION (LIGHT THEME) ===== */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* VISION CARD */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 relative overflow-hidden group shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full transition-transform group-hover:scale-110" />
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-slate-50 border border-slate-100 text-amber-500">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.vision.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                "{t.vision.text}"
              </p>
            </div>

            {/* MISSION CARD */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 relative overflow-hidden group shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full transition-transform group-hover:scale-110" />
               <div className="mb-6 inline-flex p-4 rounded-2xl bg-slate-50 border border-slate-100 text-blue-500">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.mission.title}</h3>
              <ul className="space-y-4">
                {t.mission.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ===== CORE VALUES ===== */}
      <section className="py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-16">{t.values.title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Integrity */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 mb-6 group-hover:scale-110 group-hover:border-slate-700 transition-all duration-300">
                <ShieldCheck className="text-slate-200" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.values.integrity.title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.values.integrity.desc}</p>
            </div>
            
            {/* Quality */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 mb-6 group-hover:scale-110 group-hover:border-slate-700 transition-all duration-300">
                <Award className="text-amber-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.values.quality.title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.values.quality.desc}</p>
            </div>

            {/* Sustainability */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 mb-6 group-hover:scale-110 group-hover:border-slate-700 transition-all duration-300">
                <Leaf className="text-green-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t.values.sustainability.title}</h3>
              <p className="text-slate-400 leading-relaxed">{t.values.sustainability.desc}</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
