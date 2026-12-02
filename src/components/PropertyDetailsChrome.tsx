"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function PropertyDetailsHeaderBar() {
  const { locale, dict } = useLocale();
  const BackArrow = locale === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <Link
        href={`/${locale}`}
        className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:border-[#050505] hover:bg-[#050505] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-white/15 dark:bg-[#0D0D0D] dark:text-[#FFFFFF] dark:hover:border-[#E5C100] dark:hover:bg-[#0D0D0D] dark:hover:text-[#E5C100] sm:text-sm"
      >
        <BackArrow className="h-4 w-4" aria-hidden="true" />
        <span>{dict.propertyDetails.backHome}</span>
      </Link>

      <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C100] bg-[#E5C100]/20 px-3.5 py-1.5 text-xs font-bold text-[#050505] dark:border-[#E5C100]/45 dark:bg-[#E5C100]/10 dark:text-[#E5C100]">
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{dict.propertyDetails.demoNoticeBadge}</span>
      </div>
    </div>
  );
}

export function PropertyDetailsFallback() {
  const { dict } = useLocale();

  return (
    <div
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
      aria-busy="true"
      aria-label={dict.propertyDetails.loadingAriaLabel}
    >
      <div className="space-y-3 lg:col-span-7">
        <div className="aspect-[16/10] w-full animate-pulse rounded-2xl border border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/5" />
        <div className="grid grid-cols-3 gap-3">
          <div className="aspect-[16/10] animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
          <div className="aspect-[16/10] animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
          <div className="aspect-[16/10] animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
        </div>
      </div>

      <div className="h-[440px] animate-pulse rounded-2xl border border-black/10 bg-[#FFFFFF] dark:border-white/10 dark:bg-[#0B0B0B] lg:col-span-5" />
    </div>
  );
}
