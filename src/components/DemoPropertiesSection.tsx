import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  MapPin,
  Maximize2,
  Plus,
} from "lucide-react";
import { getAllDemoProperties } from "@/data/properties";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface DemoPropertiesSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function DemoPropertiesSection({
  locale,
  dict,
}: DemoPropertiesSectionProps) {
  const properties = getAllDemoProperties(locale);
  const ForwardArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="demo-properties-heading"
      className="border-t border-black/10 bg-[#FFFFFF] py-14 transition-colors duration-300 dark:border-[#E5C100]/15 dark:bg-[#050505] sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E5C100] bg-[#E5C100]/20 px-3.5 py-1 text-xs font-bold tracking-wide text-[#050505] dark:border-[#E5C100]/45 dark:bg-[#E5C100]/10 dark:text-[#E5C100]">
            <span>{dict.demoProperties.demoBadgeShort}</span>
            <span dir="ltr">{dict.demoProperties.demoBadgeCode}</span>
          </span>
          <h2
            id="demo-properties-heading"
            className="text-2xl font-bold tracking-tight text-[#050505] dark:text-[#FFFFFF] sm:text-3xl lg:text-4xl"
          >
            {dict.demoProperties.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#525252] dark:text-white/65 sm:text-sm">
            {dict.demoProperties.disclaimer}
          </p>
          <div
            className="mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#E5C100] to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {properties.map((property) => {
            const coverImage = property.images[0];

            return (
              <article
                key={property.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA] shadow-[0_8px_28px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5C100] hover:shadow-[0_18px_40px_rgba(229,193,0,0.16)] dark:border-white/12 dark:bg-[#0B0B0B] dark:shadow-none dark:hover:border-[#E5C100]/65 dark:hover:shadow-[0_18px_45px_rgba(229,193,0,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
                  <Image
                    src={coverImage.src}
                    alt={coverImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-[#050505]/15 to-transparent dark:from-[#0B0B0B] dark:via-[#050505]/25"
                    aria-hidden="true"
                  />

                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#E5C100]/80 bg-[#050505]/85 px-3 py-1 text-xs font-bold text-[#E5C100] backdrop-blur-sm">
                      {property.categoryLabel}
                    </span>
                    <span className="rounded-full border border-white/25 bg-[#050505]/85 px-2.5 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-sm">
                      {dict.demoProperties.cardDemoTag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#525252] dark:text-white/55">
                    <span dir="ltr" className="font-mono tracking-wider">
                      {property.code}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <span>{property.location}</span>
                    </span>
                  </div>

                  <h3 className="text-lg leading-snug font-bold text-[#050505] transition-colors dark:text-[#FFFFFF] dark:group-hover:text-[#E5C100]">
                    {property.title}
                  </h3>

                  <p className="mt-2 text-base font-extrabold text-[#050505] underline decoration-[#E5C100] decoration-2 underline-offset-4 dark:text-[#E5C100] dark:no-underline">
                    {property.price}
                  </p>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#525252] dark:text-white/65">
                    {property.description}
                  </p>

                  <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-black/10 py-3 text-center text-xs dark:border-white/10">
                    <div className="flex flex-col items-center gap-1">
                      <dt className="sr-only">
                        {dict.demoProperties.areaLabel}
                      </dt>
                      <Maximize2
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <dd className="font-semibold text-[#171717] dark:text-white/90">
                        {property.areaSqm} {dict.demoProperties.sqmUnit}
                      </dd>
                    </div>
                    <div className="flex flex-col items-center gap-1 border-x border-black/10 dark:border-white/10">
                      <dt className="sr-only">
                        {dict.demoProperties.roomsLabel}
                      </dt>
                      <BedDouble
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <dd className="font-semibold text-[#171717] dark:text-white/90">
                        {property.rooms} {dict.demoProperties.roomsUnit}
                      </dd>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <dt className="sr-only">
                        {dict.demoProperties.bathroomsLabel}
                      </dt>
                      <Bath
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <dd className="font-semibold text-[#171717] dark:text-white/90">
                        {property.bathrooms} {dict.demoProperties.bathroomsUnit}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5">
                    <Link
                      href={`/${locale}/properties/${property.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#050505] bg-[#050505] px-4 py-2.5 text-sm font-bold text-[#E5C100] transition-colors hover:border-[#E5C100] hover:bg-[#E5C100] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-[#E5C100]/65 dark:bg-[#E5C100]/10 dark:text-[#E5C100] dark:hover:border-[#E5C100] dark:hover:bg-[#E5C100] dark:hover:text-[#050505]"
                    >
                      <span>{dict.demoProperties.viewDetails}</span>
                      <ForwardArrow className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Visually prominent future-platform preview button, genuinely disabled */}
        <div className="mt-12 flex flex-col items-center gap-3 text-center sm:mt-14">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center justify-center gap-3 rounded-full border border-[#E5C100] bg-[#F5F5F5] px-8 py-3.5 text-base font-bold text-[#050505]/75 opacity-80 dark:border-[#E5C100]/55 dark:bg-[#0E0E0E] dark:text-[#E5C100] dark:opacity-75 dark:shadow-[0_0_28px_rgba(229,193,0,0.08)]"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            <span>{dict.demoProperties.addProperty}</span>
            <span className="rounded-full border border-[#E5C100] bg-[#E5C100]/28 px-2.5 py-0.5 text-[11px] font-semibold text-[#050505] dark:border-[#E5C100]/35 dark:bg-[#E5C100]/10 dark:text-[#E5C100]">
              {dict.demoProperties.comingSoon}
            </span>
          </button>
          <p className="text-xs text-[#737373] dark:text-white/50">
            {dict.demoProperties.addPropertyHint}
          </p>
        </div>
      </div>
    </section>
  );
}
