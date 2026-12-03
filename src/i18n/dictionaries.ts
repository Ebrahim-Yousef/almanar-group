import type { Locale } from "./config";

export interface Dictionary {
  readonly meta: {
    readonly siteTitle: string;
    readonly siteDescription: string;
    readonly keywords: string[];
    readonly ogLocale: string;
    readonly notFoundTitle: string;
  };
  readonly brand: {
    readonly officeName: string;
    readonly tagline: string;
    readonly homeAriaLabel: string;
  };
  readonly header: {
    readonly contactButton: string;
    readonly contactMenuAriaLabel: string;
    readonly contactMenuHeading: string;
    readonly closeMenuAriaLabel: string;
    readonly officeManager: string;
    readonly officeEmployees: string;
    readonly call: string;
    readonly whatsapp: string;
    readonly callAriaPrefix: string;
    readonly whatsappAriaPrefix: string;
    readonly callsOnlyLabel: string;
    readonly callsAndWhatsAppLabel: string;
  };
  readonly languageSwitcher: {
    readonly ariaLabel: string;
    readonly menuAriaLabel: string;
    readonly arabicLabel: string;
    readonly englishLabel: string;
  };
  readonly themeToggle: {
    readonly switchToLight: string;
    readonly switchToDark: string;
  };
  readonly hero: {
    readonly imageAlt: string;
    readonly eyebrow: string;
    readonly headlineStart: string;
    readonly headlineAccent: string;
    readonly subtitle: string;
  };
  readonly categories: {
    readonly heading: string;
    readonly groupAriaLabel: string;
    readonly all: string;
    readonly ownership: string;
    readonly unfurnishedRent: string;
    readonly furnishedRent: string;
  };
  readonly demoProperties: {
    readonly demoBadgeShort: string;
    readonly demoBadgeCode: string;
    readonly cardDemoTag: string;
    readonly heading: string;
    readonly disclaimer: string;
    readonly sqmUnit: string;
    readonly roomsUnit: string;
    readonly bathroomsUnit: string;
    readonly areaLabel: string;
    readonly roomsLabel: string;
    readonly bathroomsLabel: string;
    readonly viewDetails: string;
    readonly addProperty: string;
    readonly comingSoon: string;
    readonly addPropertyHint: string;
  };
  readonly propertyDetails: {
    readonly backHome: string;
    readonly demoNoticeBadge: string;
    readonly galleryAriaLabel: string;
    readonly showImageAriaPrefix: string;
    readonly loadingAriaLabel: string;
    readonly descriptionHeading: string;
    readonly disclaimerBox: string;
    readonly whatsappButton: string;
    readonly whatsappRoutingHint: string;
    readonly whatsappIntro: string;
    readonly whatsappFieldTitle: string;
    readonly whatsappFieldCode: string;
    readonly whatsappFieldCategory: string;
    readonly whatsappFieldUrl: string;
  };
  readonly notFound: {
    readonly propertyTitle: string;
    readonly propertyDescription: string;
    readonly pageTitle: string;
    readonly pageDescription: string;
    readonly backHome: string;
  };
  readonly footer: {
    readonly description: string;
    readonly copyright: string;
    readonly secondaryBrand: string;
  };
}

const dictionaries: Record<Locale, Dictionary> = {
  ar: {
    meta: {
      siteTitle: "المنار جروب | للتسويق العقاري",
      siteDescription:
        "المنار جروب للتسويق العقاري — عقارات تمليك، إيجار فاضي، وإيجار مفروش بخدمة تواصل مباشرة وموثوقة.",
      keywords: [
        "المنار جروب",
        "تسويق عقاري",
        "عقارات تمليك",
        "إيجار فاضي",
        "إيجار مفروش",
        "Almanar Group",
      ],
      ogLocale: "ar_EG",
      notFoundTitle: "عقار غير موجود | المنار جروب",
    },
    brand: {
      officeName: "المنار جروب",
      tagline: "للتسويق العقاري",
      homeAriaLabel: "العودة إلى الصفحة الرئيسية - المنار جروب",
    },
    header: {
      // contactButton: "تواصل معنا",
      contactButton: "",
      contactMenuAriaLabel: "قائمة أرقام التواصل",
      contactMenuHeading: "قنوات التواصل المباشر",
      closeMenuAriaLabel: "إغلاق قائمة التواصل",
      officeManager: "مدير المكتب",
      officeEmployees: "موظفو المكتب",
      call: "اتصال",
      whatsapp: "واتساب",
      callAriaPrefix: "اتصال هاتفي على الرقم",
      whatsappAriaPrefix: "مراسلة عبر واتساب على الرقم",
      callsOnlyLabel: "مكالمات فقط",
      callsAndWhatsAppLabel: "مكالمات وواتساب",
    },
    languageSwitcher: {
      ariaLabel: "اختيار اللغة",
      menuAriaLabel: "قائمة اللغات",
      arabicLabel: "العربية",
      englishLabel: "English",
    },
    themeToggle: {
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToDark: "التبديل إلى الوضع الداكن",
    },
    hero: {
      imageAlt: "واجهة المنار جروب للتسويق العقاري",
      eyebrow: "المنار جروب للتسويق العقاري",
      headlineStart: "فخامة السكن",
      headlineAccent: "ورقي الاختيار العقاري",
      subtitle:
        "وجهتك الموثوقة لوحدات التمليك والإيجار الفاضي والمفروش بمعايير راقية.",
    },
    categories: {
      heading: "التصنيفات العقارية",
      groupAriaLabel: "تصنيفات العقارات",
      all: "الكل",
      ownership: "تمليك",
      unfurnishedRent: "إيجار فاضي",
      furnishedRent: "إيجار مفروش",
    },
    demoProperties: {
      // demoBadgeShort: "نماذج عرض تجريبية",
      demoBadgeShort: "",
      demoBadgeCode: "",
      cardDemoTag: "نموذج تجريبي",
      heading: "عينات عقارية استرشادية",
      disclaimer:
        "البيانات والأسعار المعروضة أدناه نماذج تجريبية للعرض فقط توضح شكل صفحات العقارات، وليست عروضاً حقيقية متاحة حالياً.",
      sqmUnit: "م²",
      roomsUnit: "غرف",
      bathroomsUnit: "حمام",
      areaLabel: "المساحة",
      roomsLabel: "الغرف",
      bathroomsLabel: "الحمامات",
      viewDetails: "عرض التفاصيل",
      addProperty: "إضافة عقار",
      comingSoon: "قريباً",
      addPropertyHint: "معاينة مرئية لميزة قادمة ضمن تطوير المنصة",
    },
    propertyDetails: {
      backHome: "العودة إلى الرئيسية",
      demoNoticeBadge: "نموذج عرض تجريبي (DEMO) — للتوضيح فقط",
      galleryAriaLabel: "معرض صور العقار",
      showImageAriaPrefix: "عرض الصورة",
      loadingAriaLabel: "جاري تحميل تفاصيل العقار",
      descriptionHeading: "وصف النموذج العقاري",
      disclaimerBox:
        "تنويه: هذه الصفحة والمواصفات والسعر المعروض عبارة عن عينة تجريبية (DEMO) لأغراض العرض التصميمي فقط.",
      whatsappButton: "استفسار عبر واتساب",
      whatsappRoutingHint: "سيتم توجيه الاستفسار مباشرة إلى رقم واتساب:",
      whatsappIntro:
        "السلام عليكم، أود الاستفسار عن العقار التالي لدى المنار جروب:",
      whatsappFieldTitle: "اسم العقار",
      whatsappFieldCode: "الكود",
      whatsappFieldCategory: "التصنيف",
      whatsappFieldUrl: "رابط التفاصيل",
    },
    notFound: {
      propertyTitle: "العقار المطلوب غير موجود",
      propertyDescription:
        "لم يتم العثور على صفحة العقار المطلوبة. يمكنك العودة إلى الصفحة الرئيسية لاستعراض النماذج المتاحة.",
      pageTitle: "الصفحة غير موجودة",
      pageDescription:
        "عذراً، الصفحة التي تبحث عنها غير متوفرة. يمكنك العودة إلى الصفحة الرئيسية.",
      backHome: "العودة إلى الرئيسية",
    },
    footer: {
      description:
        "مكتب المنار جروب للتسويق العقاري — للتواصل المباشر عبر الهاتف أو واتساب من خلال الأرقام المعتمدة للمكتب.",
      copyright: "© 2026 المنار جروب — جميع الحقوق محفوظة",
      secondaryBrand: "Almanar Group",
    },
  },
  en: {
    meta: {
      siteTitle: "Almanar Group | Luxury Real Estate",
      siteDescription:
        "Almanar Group Real Estate — Ownership, unfurnished rental, and furnished rental properties with direct, reliable contact channels.",
      keywords: [
        "Almanar Group",
        "Luxury Real Estate",
        "Ownership",
        "Unfurnished Rent",
        "Furnished Rent",
        "المنار جروب",
      ],
      ogLocale: "en_US",
      notFoundTitle: "Property Not Found | Almanar Group",
    },
    brand: {
      officeName: "Almanar Group",
      tagline: "",
      homeAriaLabel: "Back to homepage - Almanar Group",
    },
    header: {
      // contactButton: "Contact Us",
      contactButton: "",
      contactMenuAriaLabel: "Contact numbers menu",
      contactMenuHeading: "Direct Contact Channels",
      closeMenuAriaLabel: "Close contact menu",
      officeManager: "Office Manager",
      officeEmployees: "Office Team",
      call: "Call",
      whatsapp: "WhatsApp",
      callAriaPrefix: "Call phone number",
      whatsappAriaPrefix: "Message via WhatsApp at",
      callsOnlyLabel: "Calls Only",
      callsAndWhatsAppLabel: "Calls & WhatsApp",
    },
    languageSwitcher: {
      ariaLabel: "Select language",
      menuAriaLabel: "Language options",
      arabicLabel: "العربية",
      englishLabel: "English",
    },
    themeToggle: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    hero: {
      imageAlt: "Almanar Group Real Estate architectural entrance",
      eyebrow: "Almanar Group Real Estate",
      headlineStart: "Luxury Living",
      headlineAccent: "& Refined Real Estate Choice",
      subtitle:
        "Your trusted destination for ownership, unfurnished, and furnished residences at elevated standards.",
    },
    categories: {
      heading: "Property Categories",
      groupAriaLabel: "Property categories",
      all: "All",
      ownership: "Ownership",
      unfurnishedRent: "Unfurnished Rent",
      furnishedRent: "Furnished Rent",
    },
    demoProperties: {
      demoBadgeShort: "Sample Listings",
      demoBadgeCode: "DEMO",
      cardDemoTag: "Demo Sample",
      heading: "Illustrative Demo Properties",
      disclaimer:
        "All listings and prices shown below are DEMO samples for preview purposes only and do not represent currently available real units.",
      sqmUnit: "m²",
      roomsUnit: "Rooms",
      bathroomsUnit: "Baths",
      areaLabel: "Area",
      roomsLabel: "Rooms",
      bathroomsLabel: "Bathrooms",
      viewDetails: "View Details",
      addProperty: "Add Property",
      comingSoon: "Coming Soon",
      addPropertyHint: "Visual preview of an upcoming platform feature",
    },
    propertyDetails: {
      backHome: "Back to Home",
      demoNoticeBadge: "DEMO Sample Listing — For Preview Only",
      galleryAriaLabel: "Property image gallery",
      showImageAriaPrefix: "View image",
      loadingAriaLabel: "Loading property details",
      descriptionHeading: "Sample Property Description",
      disclaimerBox:
        "Notice: This page, its specifications, and the displayed price are a DEMO sample for design preview purposes only.",
      whatsappButton: "Inquire via WhatsApp",
      whatsappRoutingHint: "Your inquiry will be directed to WhatsApp:",
      whatsappIntro:
        "Hello, I would like to inquire about the following property at Almanar Group:",
      whatsappFieldTitle: "Property",
      whatsappFieldCode: "Code",
      whatsappFieldCategory: "Category",
      whatsappFieldUrl: "Details URL",
    },
    notFound: {
      propertyTitle: "Property Not Found",
      propertyDescription:
        "The requested property listing could not be found. Return to the homepage to browse available sample listings.",
      pageTitle: "Page Not Found",
      pageDescription:
        "Sorry, the page you are looking for is unavailable. You can return to the homepage.",
      backHome: "Back to Home",
    },
    footer: {
      description:
        "Almanar Group Real Estate — direct communication via phone or WhatsApp through our official office numbers.",
      copyright: "© 2026 Almanar Group — All rights reserved",
      secondaryBrand: "المنار جروب",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
