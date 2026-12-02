import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export type PropertyCategoryId =
  | "ownership"
  | "unfurnished-rent"
  | "furnished-rent";

export interface LocalizedPropertyImage {
  readonly src: string;
  readonly alt: Record<Locale, string>;
}

export interface PropertyImage {
  readonly src: string;
  readonly alt: string;
}

export interface PropertyListingRecord {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly category: PropertyCategoryId;
  readonly categoryLabel: Record<Locale, string>;
  readonly title: Record<Locale, string>;
  readonly price: Record<Locale, string>;
  readonly location: Record<Locale, string>;
  readonly areaSqm: number;
  readonly rooms: number;
  readonly bathrooms: number;
  readonly description: Record<Locale, string>;
  readonly images: readonly LocalizedPropertyImage[];
  readonly whatsappNumber?: string | null;
  readonly isDemo: true;
}

export interface PropertyListing {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly category: PropertyCategoryId;
  readonly categoryLabel: string;
  readonly title: string;
  readonly price: string;
  readonly location: string;
  readonly areaSqm: number;
  readonly rooms: number;
  readonly bathrooms: number;
  readonly description: string;
  readonly images: readonly PropertyImage[];
  readonly whatsappNumber?: string | null;
  readonly isDemo: true;
}

/**
 * Centralized bilingual DEMO property records.
 * Replace the lookup functions below with database/API calls when moving to live data.
 */
export const DEMO_PROPERTIES: readonly PropertyListingRecord[] = [
  {
    id: "demo-prop-1",
    slug: "demo-ownership-residence",
    code: "DEMO-OWN-101",
    category: "ownership",
    categoryLabel: {
      ar: "تمليك",
      en: "Ownership",
    },
    title: {
      ar: "شقة سكنية راقية — نموذج عرض تجريبي",
      en: "Luxury Residential Apartment — Demo Sample",
    },
    price: {
      ar: "4,500,000 ج.م (سعر تجريبي)",
      en: "4,500,000 EGP (Demo Price)",
    },
    location: {
      ar: "التجمع الخامس — موقع تجريبي",
      en: "Fifth Settlement — Demo Location",
    },
    areaSqm: 185,
    rooms: 3,
    bathrooms: 2,
    description: {
      ar: "نموذج عرض تجريبي يوضح طريقة تقديم وحدات التمليك في منصة المنار جروب، بتقسيم عملي يضم غرفة استقبال واسعة وثلاث غرف نوم وحمامين مع إطلالة هادئة.",
      en: "A demo sample illustrating how ownership residences are presented on Almanar Group, featuring a spacious reception, three bedrooms, two bathrooms, and a serene view.",
    },
    images: [
      {
        src: "/images/category-ownership.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - عقار تمليك لدى المنار جروب",
          en: "Demo Sample - Ownership property at Almanar Group",
        },
      },
      {
        src: "/images/hero-almanar.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - الواجهة الخارجية للمجمع السكني",
          en: "Demo Sample - Exterior residential compound facade",
        },
      },
      {
        src: "/images/office-reception.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - صالة الاستقبال والتصميم الداخلي",
          en: "Demo Sample - Luxury reception and interior finishing",
        },
      },
    ],
    whatsappNumber: "01039401202",
    isDemo: true,
  },
  {
    id: "demo-prop-2",
    slug: "demo-unfurnished-apartment",
    code: "DEMO-UNF-202",
    category: "unfurnished-rent",
    categoryLabel: {
      ar: "إيجار فاضي",
      en: "Unfurnished Rent",
    },
    title: {
      ar: "وحدة سكنية غير مفروشة — نموذج عرض تجريبي",
      en: "Unfurnished Residence — Demo Sample",
    },
    price: {
      ar: "18,000 ج.م / شهرياً (سعر تجريبي)",
      en: "18,000 EGP / month (Demo Price)",
    },
    location: {
      ar: "مدينة نصر — موقع تجريبي",
      en: "Nasr City — Demo Location",
    },
    areaSqm: 160,
    rooms: 3,
    bathrooms: 2,
    description: {
      ar: "نموذج عرض تجريبي لوحدة إيجار فاضي مصممة لتوضيح تفاصيل المساحة وعدد الغرف والموقع، مع إتاحة التواصل المباشر عبر واتساب برقم الموظف المختص.",
      en: "A demo sample for an unfurnished rental unit highlighting layout area, room count, and location details with direct WhatsApp inquiry routing.",
    },
    images: [
      {
        src: "/images/category-unfurnished.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - عقار إيجار فاضي لدى المنار جروب",
          en: "Demo Sample - Unfurnished rental unit at Almanar Group",
        },
      },
      {
        src: "/images/hero-almanar.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - مدخل المبنى السكني",
          en: "Demo Sample - Residential building entrance",
        },
      },
      {
        src: "/images/category-ownership.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - محيط الوحدة السكنية",
          en: "Demo Sample - Surrounding residential courtyard",
        },
      },
    ],
    whatsappNumber: "01039402401",
    isDemo: true,
  },
  {
    id: "demo-prop-3",
    slug: "demo-furnished-suite",
    code: "DEMO-FRN-303",
    category: "furnished-rent",
    categoryLabel: {
      ar: "إيجار مفروش",
      en: "Furnished Rent",
    },
    title: {
      ar: "وحدة فندقية مفروشة — نموذج عرض تجريبي",
      en: "Furnished Luxury Suite — Demo Sample",
    },
    price: {
      ar: "32,000 ج.م / شهرياً (سعر تجريبي)",
      en: "32,000 EGP / month (Demo Price)",
    },
    location: {
      ar: "المعادي — موقع تجريبي",
      en: "Maadi — Demo Location",
    },
    areaSqm: 145,
    rooms: 2,
    bathrooms: 2,
    description: {
      ar: "نموذج عرض تجريبي لوحدة إيجار مفروش مجهزة بالكامل، يعرض تنسيق التفاصيل والصور والتواصل السريع مع فريق المبيعات عبر واتساب.",
      en: "A demo sample for a fully furnished rental suite showcasing gallery presentation, specifications, and instant WhatsApp contact with our team.",
    },
    images: [
      {
        src: "/images/category-furnished.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - عقار إيجار مفروش لدى المنار جروب",
          en: "Demo Sample - Furnished rental unit at Almanar Group",
        },
      },
      {
        src: "/images/office-reception.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - تفاصيل التشطيب والديكور الداخلي",
          en: "Demo Sample - Interior decor and marble detailing",
        },
      },
      {
        src: "/images/category-ownership.jpg",
        alt: {
          ar: "نموذج عرض تجريبي - الواجهة والمرافق الخارجية",
          en: "Demo Sample - Exterior facade and amenities",
        },
      },
    ],
    whatsappNumber: "01090484717",
    isDemo: true,
  },
] as const;

export function localizeDemoProperty(
  record: PropertyListingRecord,
  locale: Locale
): PropertyListing {
  return {
    id: record.id,
    slug: record.slug,
    code: record.code,
    category: record.category,
    categoryLabel: record.categoryLabel[locale],
    title: record.title[locale],
    price: record.price[locale],
    location: record.location[locale],
    areaSqm: record.areaSqm,
    rooms: record.rooms,
    bathrooms: record.bathrooms,
    description: record.description[locale],
    images: record.images.map((image) => ({
      src: image.src,
      alt: image.alt[locale],
    })),
    whatsappNumber: record.whatsappNumber,
    isDemo: record.isDemo,
  };
}

export function getAllDemoProperties(locale: Locale = "ar"): PropertyListing[] {
  return DEMO_PROPERTIES.map((record) => localizeDemoProperty(record, locale));
}

export function getDemoPropertyBySlug(
  slug: string,
  locale: Locale = "ar"
): PropertyListing | undefined {
  const record = DEMO_PROPERTIES.find((property) => property.slug === slug);
  return record ? localizeDemoProperty(record, locale) : undefined;
}

export function getAllDemoPropertySlugs(): string[] {
  return DEMO_PROPERTIES.map((property) => property.slug);
}

export function buildPropertyWhatsAppMessage(params: {
  locale: Locale;
  title: string;
  code: string;
  categoryLabel: string;
  detailsUrl: string;
}): string {
  const { propertyDetails } = getDictionary(params.locale);

  return [
    propertyDetails.whatsappIntro,
    `• ${propertyDetails.whatsappFieldTitle}: ${params.title}`,
    `• ${propertyDetails.whatsappFieldCode}: ${params.code}`,
    `• ${propertyDetails.whatsappFieldCategory}: ${params.categoryLabel}`,
    `• ${propertyDetails.whatsappFieldUrl}: ${params.detailsUrl}`,
  ].join("\n");
}
