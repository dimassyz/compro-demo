import { getDictionary, type Locale, locales, defaultLocale } from "@/src/lib/dictionaries";
import { Package, ShoppingBag, Container, Download, FileText, ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

interface PageProps {
  params: {
    lang: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: `Rice Husk Ash Specifications | RHA Export (${lang.toUpperCase()})`,
    description: "Technical specifications for Premium Rice Husk Ash. SiO2 > 90%, Low Carbon, High Purity Amorphous Silica.",
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { lang } = await params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);
  const t = dictionary.product.page;

  // Logic for WhatsApp Button
  const phoneNumber = "6281234567890"; // Placeholder number
  const whatsappMessage = validLang === 'id' 
    ? "Halo, saya melihat website Anda dan tertarik dengan Abu Sekam Padi (RHA) High Silica. Bisakah saya minta penawaran?"
    : "Hello, I saw your website and I am interested in your High Silica Rice Husk Ash. Could you please send me a quotation/specification?";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[40vh] bg-slate-900 flex items-center justify-center overflow-hidden pt-32 pb-32">
        {/* Background Gradient & Texture */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">
            {t.title}
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ===== LEFT COLUMN: SPEC TABLE ===== */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
              <div className="p-6 md:p-8 border-b border-slate-100 bg-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-amber-100/50 rounded-lg">
                    <FileText className="text-amber-600" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 font-heading">
                    {t.specs.title}
                  </h2>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-slate-100">
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 w-1/2 bg-slate-50/50">{t.specs.silica}</th>
                      <td className="py-4 px-6 md:px-8 font-bold text-slate-900 text-lg">&gt; 90%</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.moisture}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">&lt; 3%</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.loi}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">&lt; 5%</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.carbon}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">&lt; 5%</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.particle}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">{t.specs.mesh}</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.color}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">{t.specs.grey}</td>
                    </tr>
                    <tr className="group hover:bg-slate-50/80 transition-colors">
                      <th className="py-4 px-6 md:px-8 font-semibold text-slate-700 bg-slate-50/50">{t.specs.ph}</th>
                      <td className="py-4 px-6 md:px-8 font-medium text-slate-700 text-lg">7.0 - 8.0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Packging Options */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 p-6 md:p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading border-b border-slate-100 pb-4">
                {t.packaging.title}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Jumbo Bag */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-amber-200 transition-colors group">
                  <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-4 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Package size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{t.packaging.jumbo.title}</h4>
                  <p className="text-amber-600 font-semibold text-sm mb-2">{t.packaging.jumbo.desc}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{t.packaging.jumbo.detail}</p>
                </div>

                {/* Small Bag */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-amber-200 transition-colors group">
                  <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-4 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <ShoppingBag size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{t.packaging.small.title}</h4>
                  <p className="text-amber-600 font-semibold text-sm mb-2">{t.packaging.small.desc}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{t.packaging.small.detail}</p>
                </div>

                {/* Bulk */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-amber-200 transition-colors group">
                  <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-4 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Container size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{t.packaging.bulk.title}</h4>
                  <p className="text-amber-600 font-semibold text-sm mb-2">{t.packaging.bulk.desc}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{t.packaging.bulk.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== RIGHT COLUMN: CTAs & SUMMARY ===== */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions Card */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-8 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Downloads & Contact
              </h3>
              
              <div className="space-y-4">
                {/* Download PDF Button */}
                <a 
                  href={`/specs/rha-datasheet-${validLang}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-4 px-6 rounded-xl transition-all duration-200 border border-slate-200 group"
                >
                  <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                  <span className="text-sm">{t.download}</span>
                </a>

                {/* WhatsApp Button */}
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-green-600/20 hover:shadow-green-600/30 transition-all duration-200 mt-4"
                >
                  <MessageCircle size={20} />
                  <span>{t.whatsapp}</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-semibold text-slate-900 mb-2">{t.whyChooseUs.title}</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2" />
                    <span>{t.whyChooseUs.reason1}</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2" />
                    <span>{t.whyChooseUs.reason2}</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2" />
                    <span>{t.whyChooseUs.reason3}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== VISUAL PROOF / FACTORY TOUR ===== */}
      <section className="bg-slate-900 py-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-amber-500 mb-4">
               {validLang === 'id' ? "Fasilitas Produksi Terintegrasi" : "Integrated Production Facility"}
             </h2>
             <p className="text-slate-400 text-lg">
               {validLang === 'id' ? "Dari sumber hingga pengiriman, kami mengontrol setiap langkah." : "From sourcing to shipment, we control every step."}
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Card 1: Hands */}
             <div className="group relative h-80 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
               <Image 
                 src="/images/about-hands-ash.png"
                 alt="Quality Control"
                 fill
                 className="object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 p-6 w-full">
                 <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-500 transition-colors">
                   {validLang === 'id' ? "Kontrol Kualitas Ketat" : "Strict Quality Control"}
                 </h3>
                 <div className="h-1 w-12 bg-amber-500 rounded-full" />
               </div>
             </div>

             {/* Card 2: Warehouse */}
             <div className="group relative h-80 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
               <Image 
                 src="/images/warehouse-jumbo-bags.png"
                 alt="Ready Stock Capacity"
                 fill
                 className="object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 p-6 w-full">
                 <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-500 transition-colors">
                   {validLang === 'id' ? "Kapasitas Stok Siap Kirim" : "Ready Stock Capacity"}
                 </h3>
                 <div className="h-1 w-12 bg-amber-500 rounded-full" />
               </div>
             </div>

             {/* Card 3: Logistics */}
             <div className="group relative h-80 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
               <Image 
                 src="/images/loading-container.png"
                 alt="Secure Container Loading"
                 fill
                 className="object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-500 transition-colors">
                    {validLang === 'id' ? "Pemuatan Kontainer Aman" : "Secure Container Loading"}
                  </h3>
                  <div className="h-1 w-12 bg-amber-500 rounded-full" />
               </div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
