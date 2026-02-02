import { locales, defaultLocale, type Locale } from "@/src/lib/dictionaries";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | PT Jaya Abadi",
  description: "Terms and Conditions of Supply for PT Jaya Abadi.",
};

export default async function TermsPage({ params }: { params: { lang: string } }) {
  const { lang } = await params;
  const isId = lang === 'id';

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 py-32 px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-heading font-bold text-white mb-8">
          {isId ? "Syarat & Ketentuan" : "Terms of Service"}
        </h1>
        
        <div className="space-y-8 text-lg leading-relaxed">
          
          {/* CRITICAL DISCLAIMER BOX */}
          <section className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-2xl relative overflow-hidden">
             <div className="flex items-start gap-4">
                <div className="text-amber-500 text-3xl font-bold">!</div>
                <div>
                   <h2 className="text-xl font-bold text-amber-500 mb-2">
                     {isId ? "Penting: Spesifikasi Produk" : "Important Disclaimer: Product Specifications"}
                   </h2>
                   <p className="text-sm md:text-base text-amber-100/90">
                     {isId 
                       ? <>Spesifikasi produk (termasuk namun tidak terbatas pada konten SiO2, Kelembaban, dan LOI) yang tercantum di situs web ini adalah <strong>nilai tipikal</strong> yang berasal dari uji laboratorium standar. Abu Sekam Padi adalah bahan berbasis alam yang berasal dari residu pertanian; oleh karena itu, <strong>variasi minor mungkin terjadi</strong> antar batch. PT Jaya Abadi sangat menyarankan agar semua pembeli melakukan uji laboratorium independen mereka sendiri pada sampel sebelum melanjutkan dengan produksi massal atau aplikasi.</>
                       : <>The product specifications (including but not limited to SiO2 content, Moisture, and LOI) listed on this website are <strong>typical values</strong> derived from standard laboratory tests. Rice Husk Ash is a natural-based material derived from agricultural residue; therefore, <strong>minor variations may occur</strong> between batches. PT Jaya Abadi strongly recommends that all buyers conduct their own independent lab testing on samples before proceeding with mass production or application.</>
                     }
                   </p>
                </div>
             </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "1. Penerimaan Syarat" : "1. Acceptance of Terms"}</h2>
            <p>
              {isId
                ? "Dengan mengakses dan menggunakan situs web ini, Anda menerima dan setuju untuk terikat oleh syarat dan ketentuan perjanjian ini. Jika Anda tidak setuju untuk mematuhi syarat-syarat ini, harap jangan gunakan situs ini."
                : "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this site."
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "2. Penjualan Internasional & Incoterms" : "2. International Sales & Incoterms"}</h2>
            <p>
              {isId
                ? "Semua penjualan internasional tunduk pada persyaratan khusus yang disepakati dalam Kontrak Penjualan / Faktur Proforma. Kecuali dinyatakan lain, Incoterms® 2020 standar berlaku (FOB, CIF, html). Peralihan risiko terjadi sesuai dengan Incoterm yang disepakati."
                : "All international sales are subject to the specific terms agreed upon in the Sales Contract / Proforma Invoice. Unless otherwise stated, standard Incoterms® 2020 apply (FOB, CIF, etc.). The transfer of risk occurs in accordance with the agreed Incoterm."
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "3. Batasan Tanggung Jawab" : "3. Limitation of Liability"}</h2>
            <p>
              {isId
                ? "PT Jaya Abadi tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial yang diakibatkan oleh penggunaan atau ketidakmampuan menggunakan materi di situs web ini atau kinerja produk, bahkan jika PT Jaya Abadi telah diberitahu tentang kemungkinan kerugian tersebut."
                : "PT Jaya Abadi shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use materials on this website or the performance of the products, even if PT Jaya Abadi has been advised of the possibility of such damages."
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "4. Hak Kekayaan Intelektual" : "4. Intellectual Property"}</h2>
            <p>
              {isId
                ? "Semua konten di situs web ini, termasuk teks, grafik, logo, dan gambar, adalah milik PT Jaya Abadi dan dilindungi oleh undang-undang hak cipta internasional."
                : "All content on this website, including text, graphics, logos, and images, is the property of PT Jaya Abadi and is protected by international copyright laws."
              }
            </p>
          </section>
          
          <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
            {isId ? "Terakhir Diperbarui: Februari 2026" : "Last Updated: February 2026"}
          </div>
        </div>
      </div>
    </main>
  );
}
