"use client";

import { ShieldCheck, Users } from "lucide-react";
import { EMPLOYEE_CONTACTS, MANAGER_CONTACTS } from "@/data/contacts";
import { BrandMark } from "./BrandMark";
import { ContactRow } from "./ContactActions";
import { useLocale } from "./LocaleProvider";

export function SiteFooter() {
  const { dict } = useLocale();

  return (
    <footer className="mt-auto border-t border-black/10 bg-[#FAFAFA] transition-colors duration-300 dark:border-[#E5C100]/20 dark:bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <BrandMark dict={dict} size="md" />
            <p className="max-w-xs text-sm leading-relaxed text-[#525252] dark:text-white/65">
              {dict.footer.description}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-3.5 flex items-center gap-2 text-sm font-bold text-[#050505] dark:text-[#E5C100]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#E5C100] text-[#050505] dark:h-auto dark:w-auto dark:bg-transparent dark:text-[#E5C100]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2>{dict.header.officeManager}</h2>
            </div>
            <ul className="space-y-2.5">
              {MANAGER_CONTACTS.map((contact) => (
                <ContactRow key={contact.id} contact={contact} dict={dict} />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-3.5 flex items-center gap-2 text-sm font-bold text-[#050505] dark:text-[#E5C100]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#E5C100] text-[#050505] dark:h-auto dark:w-auto dark:bg-transparent dark:text-[#E5C100]">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2>{dict.header.officeEmployees}</h2>
            </div>
            <ul className="space-y-2.5">
              {EMPLOYEE_CONTACTS.map((contact) => (
                <ContactRow key={contact.id} contact={contact} dict={dict} />
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-black/10 pt-6 text-xs text-[#525252] dark:border-white/10 dark:text-white/50 sm:flex-row">
          <p>{dict.footer.copyright}</p>
          <p className="tracking-wider text-[#737373] dark:text-white/40">
            {dict.footer.secondaryBrand}
          </p>
        </div>
      </div>
    </footer>
  );
}
