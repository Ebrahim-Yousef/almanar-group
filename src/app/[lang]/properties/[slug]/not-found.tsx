"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function PropertyNotFound() {
  const { locale, dict } = useLocale();
  const BackArrow = locale === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] transition-colors duration-300 dark:bg-[#050505]">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <span className="rounded-full border border-[#E5C100] bg-[#E5C100]/20 px-4 py-1 text-xs font-bold text-[#050505] dark:border-[#E5C100]/45 dark:bg-[#E5C100]/10 dark:text-[#E5C100]">
          404
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#050505] dark:text-[#FFFFFF] sm:text-3xl">
          {dict.notFound.propertyTitle}
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#525252] dark:text-white/65">
          {dict.notFound.propertyDescription}
        </p>
        <Link
          href={`/${locale}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E5C100] bg-[#E5C100] px-6 py-2.5 text-sm font-bold text-[#050505] transition-colors hover:bg-[#F0D22B]"
        >
          <BackArrow className="h-4 w-4" aria-hidden="true" />
          <span>{dict.notFound.backHome}</span>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
