import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Hash, MapPin, Maximize2 } from "lucide-react";
import {
  PropertyDetailsFallback,
  PropertyDetailsHeaderBar,
} from "@/components/PropertyDetailsChrome";
import { PropertyGallery } from "@/components/PropertyGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppInquiryButton } from "@/components/WhatsAppInquiryButton";
import {
  getAllDemoPropertySlugs,
  getDemoPropertyBySlug,
} from "@/data/properties";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateStaticParams() {
  return getAllDemoPropertySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/properties/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }

  const dict = getDictionary(lang);
  const property = getDemoPropertyBySlug(slug, lang);

  if (!property) {
    return {
      title: dict.meta.notFoundTitle,
    };
  }

  return {
    title: `${property.title} | ${dict.brand.officeName}`,
    description: `${property.categoryLabel} — ${property.location} — ${property.price}. ${property.description}`,
    alternates: {
      canonical: `/${lang}/properties/${slug}`,
      languages: {
        ar: `/ar/properties/${slug}`,
        en: `/en/properties/${slug}`,
      },
    },
    openGraph: {
      title: `${property.title} | ${dict.brand.officeName}`,
      description: property.description,
      locale: dict.meta.ogLocale,
      type: "article",
    },
  };
}

type PropertyDetailsParams = PageProps<"/[lang]/properties/[slug]">["params"];

async function PropertyDetailsContent({
  params,
}: {
  params: PropertyDetailsParams;
}) {
  const { lang, slug } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const property = getDemoPropertyBySlug(slug, lang);

  if (!property) {
    notFound();
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <PropertyGallery
            images={property.images}
            categoryLabel={property.categoryLabel}
          />
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#FFFFFF] p-6 shadow-[0_10px_32px_rgba(0,0,0,0.05)] transition-colors duration-300 dark:border-white/12 dark:bg-[#0B0B0B] dark:shadow-none sm:p-8 lg:col-span-5">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4 dark:border-white/10">
              <span className="rounded-full border border-[#E5C100] bg-[#E5C100]/22 px-3 py-1 text-xs font-bold text-[#050505] dark:border-[#E5C100]/60 dark:bg-[#E5C100]/12 dark:text-[#E5C100]">
                {property.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] dark:text-white/65">
                <Hash
                  className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                  aria-hidden="true"
                />
                <span dir="ltr" className="font-mono tracking-wider">
                  {property.code}
                </span>
              </span>
            </div>

            <h1 className="text-xl leading-snug font-extrabold text-[#050505] dark:text-[#FFFFFF] sm:text-2xl">
              {property.title}
            </h1>

            <p className="mt-3 text-xl font-extrabold text-[#050505] underline decoration-[#E5C100] decoration-2 underline-offset-4 dark:text-[#E5C100] dark:no-underline sm:text-2xl">
              {property.price}
            </p>

            <div className="mt-3 flex items-center gap-2 text-sm text-[#404040] dark:text-white/75">
              <MapPin
                className="h-4 w-4 shrink-0 text-[#050505] dark:text-[#E5C100]"
                aria-hidden="true"
              />
              <span>{property.location}</span>
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-black/10 bg-[#FAFAFA] p-4 text-center dark:border-white/10 dark:bg-[#070707]">
              <div className="flex flex-col items-center gap-1.5">
                <Maximize2
                  className="h-4 w-4 text-[#050505] dark:text-[#E5C100]"
                  aria-hidden="true"
                />
                <dt className="text-[11px] text-[#525252] dark:text-white/55">
                  {dict.demoProperties.areaLabel}
                </dt>
                <dd className="text-sm font-bold text-[#050505] dark:text-[#FFFFFF]">
                  {property.areaSqm} {dict.demoProperties.sqmUnit}
                </dd>
              </div>

              <div className="flex flex-col items-center gap-1.5 border-x border-black/10 dark:border-white/10">
                <BedDouble
                  className="h-4 w-4 text-[#050505] dark:text-[#E5C100]"
                  aria-hidden="true"
                />
                <dt className="text-[11px] text-[#525252] dark:text-white/55">
                  {dict.demoProperties.roomsLabel}
                </dt>
                <dd className="text-sm font-bold text-[#050505] dark:text-[#FFFFFF]">
                  {property.rooms} {dict.demoProperties.roomsUnit}
                </dd>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <Bath
                  className="h-4 w-4 text-[#050505] dark:text-[#E5C100]"
                  aria-hidden="true"
                />
                <dt className="text-[11px] text-[#525252] dark:text-white/55">
                  {dict.demoProperties.bathroomsLabel}
                </dt>
                <dd className="text-sm font-bold text-[#050505] dark:text-[#FFFFFF]">
                  {property.bathrooms} {dict.demoProperties.bathroomsUnit}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <h2 className="text-sm font-bold text-[#050505] dark:text-[#E5C100]">
                {dict.propertyDetails.descriptionHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#404040] dark:text-white/75">
                {property.description}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-[#E5C100]/60 bg-[#E5C100]/12 p-3.5 text-xs leading-relaxed text-[#050505] dark:border-[#E5C100]/25 dark:bg-[#070707] dark:text-white/65">
              {dict.propertyDetails.disclaimerBox}
            </div>
          </div>

          <div className="mt-7 border-t border-black/10 pt-6 dark:border-white/10">
            <WhatsAppInquiryButton
              slug={property.slug}
              title={property.title}
              code={property.code}
              categoryLabel={property.categoryLabel}
              whatsappNumber={property.whatsappNumber}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default function PropertyDetailsPage({
  params,
}: PageProps<"/[lang]/properties/[slug]">) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] transition-colors duration-300 dark:bg-[#050505]">
      <SiteHeader />

      <main className="flex-1 py-8 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PropertyDetailsHeaderBar />

          <Suspense fallback={<PropertyDetailsFallback />}>
            <PropertyDetailsContent params={params} />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
