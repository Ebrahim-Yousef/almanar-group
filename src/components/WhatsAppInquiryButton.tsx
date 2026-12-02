"use client";

import { useSyncExternalStore } from "react";
import { MessageCircle } from "lucide-react";
import {
  getPropertyWhatsAppHref,
  resolvePropertyWhatsAppNumber,
} from "@/data/contacts";
import { buildPropertyWhatsAppMessage } from "@/data/properties";
import { useLocale } from "./LocaleProvider";

interface WhatsAppInquiryButtonProps {
  slug: string;
  title: string;
  code: string;
  categoryLabel: string;
  whatsappNumber?: string | null;
}

const noopSubscribe = () => () => {};

export function WhatsAppInquiryButton({
  slug,
  title,
  code,
  categoryLabel,
  whatsappNumber,
}: WhatsAppInquiryButtonProps) {
  const { locale, dict } = useLocale();
  const detailsUrl = useSyncExternalStore(
    noopSubscribe,
    () => window.location.href,
    () => `/${locale}/properties/${slug}`
  );

  const resolvedNumber = resolvePropertyWhatsAppNumber(whatsappNumber);
  const message = buildPropertyWhatsAppMessage({
    locale,
    title,
    code,
    categoryLabel,
    detailsUrl,
  });
  const href = getPropertyWhatsAppHref(whatsappNumber, message);

  return (
    <div className="space-y-2.5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5C100] bg-[#E5C100] px-6 py-3.5 text-base font-extrabold text-[#050505] transition-all hover:bg-[#F0D22B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>{dict.propertyDetails.whatsappButton}</span>
      </a>
      <p className="text-center text-xs text-[#525252] dark:text-white/60">
        {dict.propertyDetails.whatsappRoutingHint}{" "}
        <span
          dir="ltr"
          className="inline-block rounded bg-[#E5C100]/22 px-1.5 py-0.5 font-semibold text-[#050505] tabular-nums dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#E5C100]"
        >
          {resolvedNumber}
        </span>
      </p>
    </div>
  );
}
