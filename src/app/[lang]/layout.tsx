import type { Metadata } from "next";
import { getDictionary, type Locale, locales, defaultLocale } from "@/src/lib/dictionaries";
import { Navbar, Footer, WhatsAppButton } from "@/src/components";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);

  return {
    title: {
      default: dictionary.metadata.title,
      template: `%s | RHA Export`,
    },
    description: dictionary.metadata.description,
    keywords: [
      "Rice Husk Ash",
      "RHA",
      "Silica",
      "Industrial Silica",
      "Export",
      "Indonesia",
      "Manufacturer",
    ],
    authors: [{ name: "RHA Export" }],
    openGraph: {
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      type: "website",
      locale: validLang === "id" ? "id_ID" : "en_US",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "id" }];
}

export default async function LangLayout(props: LayoutProps<"/[lang]">) {
  const { lang } = await props.params;
  const validLang = (locales.includes(lang as Locale) ? lang : defaultLocale) as Locale;
  const dictionary = await getDictionary(validLang);

  return (
    <>
      <Navbar dictionary={dictionary} lang={validLang} />
      <main>{props.children}</main>
      <Footer dictionary={dictionary} lang={validLang} />
      <WhatsAppButton
        phoneNumber="6281234567890"
        message={dictionary.whatsapp.message}
      />
    </>
  );
}
