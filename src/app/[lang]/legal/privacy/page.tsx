import { locales, defaultLocale, type Locale } from "@/src/lib/dictionaries";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | PT Jaya Abadi",
  description: "Privacy Policy and Data Handling Practices for PT Jaya Abadi.",
};

export default async function PrivacyPage({ params }: { params: { lang: string } }) {
  const { lang } = await params;
  const isId = lang === 'id';

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 py-32 px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-heading font-bold text-white mb-8">
          {isId ? "Kebijakan Privasi" : "Privacy Policy"}
        </h1>
        
        <div className="space-y-8 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "1. Pendahuluan" : "1. Introduction"}</h2>
            <p>
              {isId 
                ? 'PT Jaya Abadi ("kami") menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan privasi ini menginformasikan bagaimana kami menjaga data pribadi Anda saat Anda mengunjungi situs web kami.'
                : 'PT Jaya Abadi ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy informs you about how we look after your personal data when you visit our website and buy our products.'
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "2. Pengumpulan Data" : "2. Data Collection"}</h2>
            <p>
              {isId
                ? "Kami bertindak terutama sebagai entitas B2B. Kami tidak menjual, memperdagangkan, atau memindahkan informasi pribadi Anda ke pihak luar. Kami mungkin mengumpulkan data minimal seperti alamat IP untuk tujuan analitik guna meningkatkan kinerja situs web kami."
                : "We act primarily as a B2B entity. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. We may collect minimal data such as IP addresses for analytics purposes to improve our website performance."
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "3. WhatsApp & Tautan Pihak Ketiga" : "3. WhatsApp & Third-Party links"}</h2>
            <p>
              {isId
                ? 'Situs web kami menyertakan tautan "Chat WhatsApp". Dengan mengklik tautan ini, Anda akan diarahkan ke aplikasi atau situs web WhatsApp. Harap dicatat bahwa mengklik tautan ini mengirimkan nomor telepon Anda ke WhatsApp Inc. Kami tidak mengontrol dan tidak bertanggung jawab atas praktik privasi WhatsApp.'
                : 'Our website includes "Click to Chat" links to WhatsApp. By clicking these links, you will be redirected to the WhatsApp application or website. Please note that clicking these links transmits your phone number and basic device information to WhatsApp Inc. We do not control and are not responsible for WhatsApp\'s privacy practices.'
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "4. Cookies" : "4. Cookies"}</h2>
            <p>
              {isId
                ? "Kami menggunakan cookie yang sangat diperlukan untuk memastikan situs web berfungsi dengan benar. Kami dapat menggunakan cookie analitik anonim untuk memahami lalu lintas pengunjung. Anda dapat memilih untuk menonaktifkan cookie melalui pengaturan browser Anda."
                : "We use strictly necessary cookies to ensure the website functions correctly. We may use anonymous analytics cookies to understand visitor traffic. You can choose to disable cookies through your browser settings."
              }
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">{isId ? "5. Hubungi Kami" : "5. Contact Us"}</h2>
            <p>
              {isId
                ? "Jika Anda memiliki pertanyaan mengenai kebijakan privasi ini, Anda dapat menghubungi kami menggunakan informasi di bawah ini:"
                : "If you have any questions regarding this privacy policy, you may contact us using the information below:"
              }
            </p>
            <div className="mt-4 p-4 bg-slate-900 rounded-xl border border-slate-800">
               <p className="font-bold text-white">PT Jaya Abadi</p>
               <p>Email: info@ptjayaabadi.com</p>
               <p>Surabaya Industrial Estate, East Java, Indonesia</p>
            </div>
          </section>
          
          <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
            {isId ? "Terakhir Diperbarui: Februari 2026" : "Last Updated: February 2026"}
          </div>
        </div>
      </div>
    </main>
  );
}
