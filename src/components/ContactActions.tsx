import { MessageCircle, Phone } from "lucide-react";
import {
  type ContactPerson,
  getTelHref,
  getWhatsAppHref,
} from "@/data/contacts";
import type { Dictionary } from "@/i18n/dictionaries";

interface ContactRowProps {
  contact: ContactPerson;
  dict: Dictionary;
  compact?: boolean;
}

export function ContactRow({
  contact,
  dict,
  compact = false,
}: ContactRowProps) {
  const telHref = getTelHref(contact.phone);
  const whatsAppHref = getWhatsAppHref(contact);
  const capabilityText =
    contact.capabilityKey === "callsOnly"
      ? dict.header.callsOnlyLabel
      : dict.header.callsAndWhatsAppLabel;

  return (
    <li
      className={`flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#E5C100] dark:border-white/10 dark:bg-[#0D0D0D] dark:hover:border-[#E5C100]/35 ${
        compact ? "px-3 py-2.5" : "px-4 py-3"
      }`}
    >
      <div className="flex min-w-0 flex-col">
        <span
          dir="ltr"
          className="text-start text-sm font-semibold tracking-wider text-[#050505] tabular-nums dark:text-[#FFFFFF] sm:text-[15px]"
        >
          {contact.phone}
        </span>
        {contact.role === "manager" && (
          <span className="mt-1 inline-block w-fit rounded bg-[#E5C100]/22 px-1.5 py-0.5 text-[11px] font-semibold text-[#050505] dark:mt-0.5 dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#E5C100]/85">
            {capabilityText}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <a
          href={telHref}
          aria-label={`${dict.header.callAriaPrefix} ${contact.phone}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/15 bg-[#F7F7F7] px-2.5 text-xs font-medium text-[#050505] transition-colors hover:border-[#050505] hover:bg-[#050505] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-white/15 dark:bg-[#151515] dark:text-[#FFFFFF] dark:hover:border-[#E5C100] dark:hover:bg-[#151515] dark:hover:text-[#E5C100]"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.header.call}</span>
        </a>

        {whatsAppHref !== null && (
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.header.whatsappAriaPrefix} ${contact.phone}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E5C100] bg-[#E5C100] px-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#F0D22B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-[#E5C100]/45 dark:bg-[#E5C100]/12 dark:text-[#E5C100] dark:hover:border-[#E5C100] dark:hover:bg-[#E5C100] dark:hover:text-[#050505]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.header.whatsapp}</span>
          </a>
        )}
      </div>
    </li>
  );
}
