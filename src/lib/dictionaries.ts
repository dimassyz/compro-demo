import "server-only";

export type Locale = "en" | "id";

export const locales: Locale[] = ["en", "id"];
export const defaultLocale: Locale = "en";

// Type for dictionary structure
export interface Dictionary {
  metadata: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    product: string;
    contact: string;
  };
  aboutPage: {
    title: string;
    heroSubtitle: string;
    profile: {
      title: string;
      text: string;
    };
    vision: {
      title: string;
      text: string;
    };
    mission: {
      title: string;
      points: string[];
    };
    values: {
      title: string;
      integrity: {
        title: string;
        desc: string;
      };
      quality: {
        title: string;
        desc: string;
      };
      sustainability: {
        title: string;
        desc: string;
      };
    };
  };
  contactPage: {
    title: string;
    subtitle: string;
    whatsapp: string;
    email: string;
    addressTitle: string;
    hoursTitle: string;
    hours: string;
    faq: {
      title: string;
      q1: string;
      a1: string;
      q2: string;
      a2: string;
      q3: string;
      a3: string;
    };
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
    ctaSecondary: string;
  };
  trust: {
    title: string;
    description: string;
    stat1Label: string;
    stat1Value: string;
    stat2Label: string;
    stat2Value: string;
    stat3Label: string;
    stat3Value: string;
  };
  product: {
    title: string;
    subtitle: string;
    description: string;
    spec1Label: string;
    spec1Value: string;
    spec2Label: string;
    spec2Value: string;
    spec3Label: string;
    spec3Value: string;
    spec4Label: string;
    spec4Value: string;
    cta: string;
    page: {
      title: string;
      subtitle: string;
      specs: {
        title: string;
        silica: string;
        moisture: string;
        loi: string;
        carbon: string;
        particle: string;
        color: string;
        ph: string;
        grey: string;
        mesh: string;
      };
      packaging: {
        title: string;
        jumbo: {
          title: string;
          desc: string;
          detail: string;
        };
        small: {
          title: string;
          desc: string;
          detail: string;
        };
        bulk: {
          title: string;
          desc: string;
          detail: string;
        };
      };
      download: string;
      whatsapp: string;
      whyChooseUs: {
        title: string;
        reason1: string;
        reason2: string;
        reason3: string;
      };
    };
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
  footer: {
    copyright: string;
    tagline: string;
    quickLinks: string;
    support: string;
    privacy: string;
    terms: string;
    help: string;
    contact: string;
  };
  whatsapp: {
    message: string;
  };
}

// Dictionary loader with static imports for optimal performance
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/src/dictionaries/en.json").then((m) => m.default),
  id: () => import("@/src/dictionaries/id.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  // Fallback to default locale if invalid
  const validLocale = locales.includes(locale) ? locale : defaultLocale;
  return dictionaries[validLocale]();
}
