import { getDictionary, type Locale, locales, defaultLocale } from "@/src/lib/dictionaries";
import { MessageCircle, Mail, MapPin, Clock, HelpCircle, ChevronRight, ExternalLink } from "lucide-react";
import { Metadata } from "next";

interface PageProps {
  params: {
    lang: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: `Contact Us | RHA Export (${lang.toUpperCase()})`,
    description: "Contact PT Jaya Abadi for Rice Husk Ash export inquiries. WhatsApp, Email, or Visit our Factory in East Java.",
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);
  const t = dictionary.contactPage;

  // WhatsApp Logic
  const phone = "6281234567890";
  const message = validLang === 'id' 
    ? "Halo, saya tertarik dengan produk RHA Anda." 
    : "Hello, I am interested in your RHA product.";
  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <main className="bg-slate-50 min-h-screen">
      
      {/* ===== HEADER ===== */}
      <section className="bg-slate-900 border-b border-slate-800 pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/industry-bg.png')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/40" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            {t.title}
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* ===== CONTENT GRID ===== */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* LEFT: CONTACT ACTIONS */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between h-full">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <MessageCircle className="text-amber-500" /> Options
              </h2>
              
              <div className="space-y-6">
                {/* WhatsApp Priority Button */}
                <a 
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-6 bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg shadow-green-600/20 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <MessageCircle size={32} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg">{t.whatsapp}</div>
                      <div className="text-green-100 text-sm">Response Time: &lt; 1 Hour</div>
                    </div>
                  </div>
                  <ChevronRight className="opacity-50 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* Email Button */}
                <a 
                  href="mailto:sales@rhajayaabadi.com"
                  className="flex items-center justify-between p-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl border border-slate-200 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-200 rounded-xl text-slate-600">
                      <Mail size={28} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg">{t.email}</div>
                      <div className="text-slate-500 text-sm">sales@rhajayaabadi.com</div>
                    </div>
                  </div>
                  <ChevronRight className="opacity-50 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100 space-y-6">
                 {/* Office */}
                 <div className="flex items-start gap-4">
                   <div className="p-2 bg-slate-50 rounded-lg text-slate-400 mt-1">
                     <MapPin size={20} />
                   </div>
                   <div>
                     <div className="font-semibold text-slate-900">{t.addressTitle}</div>
                     <div className="text-slate-600 leading-relaxed">
                       Jl. Industri Raya No. 88, Surabaya Industrial Estate,<br/>
                       East Java, Indonesia 60293
                     </div>
                   </div>
                 </div>

                 {/* Hours */}
                 <div className="flex items-start gap-4">
                   <div className="p-2 bg-slate-50 rounded-lg text-slate-400 mt-1">
                     <Clock size={20} />
                   </div>
                   <div>
                     <div className="font-semibold text-slate-900">{t.hoursTitle}</div>
                     <div className="text-slate-600">
                       {t.hours}
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: FAQ TRUST BUILDER */}
          <div className="bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-900/20 text-slate-300 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <HelpCircle className="text-amber-500" /> {t.faq.title}
            </h2>
            
            <div className="space-y-6 divide-y divide-slate-800">
              {/* Q1 */}
              <div className="pt-4 first:pt-0">
                <h3 className="text-lg font-medium text-white mb-2">{t.faq.q1}</h3>
                <p className="text-slate-400 leading-relaxed pl-4 border-l-2 border-amber-500">
                  {t.faq.a1}
                </p>
              </div>

              {/* Q2 */}
              <div className="pt-6">
                <h3 className="text-lg font-medium text-white mb-2">{t.faq.q2}</h3>
                <p className="text-slate-400 leading-relaxed pl-4 border-l-2 border-amber-500">
                  {t.faq.a2}
                </p>
              </div>

              {/* Q3 */}
              <div className="pt-6">
                <h3 className="text-lg font-medium text-white mb-2">{t.faq.q3}</h3>
                <p className="text-slate-400 leading-relaxed pl-4 border-l-2 border-amber-500">
                  {t.faq.a3}
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-slate-800/50 rounded-xl border border-slate-800 text-sm text-center">
              Still have questions? Chat with us directly via WhatsApp for instant answers.
            </div>
          </div>

        </div>
      </section>

      {/* ===== DARK MODE INTERACTIVE MAP ===== */}
      <section className="w-full h-[400px] lg:h-[500px] relative overflow-hidden bg-slate-900 border-t border-slate-800">
        
        {/* Map Container with Dark Mode Filters */}
        <div className="w-full h-full grayscale invert brightness-[0.8] contrast-[1.2]">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63320.41785465243!2d112.723827!3d-7.316885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3027a76e352bea0!2sSurabaya%20Industrial%20Estate%20Rungkut!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
           />
        </div>

        {/* Floating Info Card (Normal Colors) */}
        <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 z-10 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-slate-700 shadow-2xl max-w-xs">
          <div className="flex items-start gap-3">
             <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
               <MapPin size={24} />
             </div>
             <div>
                <h3 className="text-amber-500 font-bold text-lg mb-1">PT Jaya Abadi HQ</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Rungkut Industrial Estate,<br/>
                  Surabaya, East Java
                </p>
                
                <a 
                  href="https://maps.google.com/?q=Surabaya+Industrial+Estate+Rungkut" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white border border-slate-600 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <ExternalLink size={12} />
                  Open in Google Maps
                </a>
             </div>
          </div>
        </div>

      </section>

    </main>
  );
}
