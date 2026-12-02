"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone, ShieldCheck, Users, X } from "lucide-react";
import { EMPLOYEE_CONTACTS, MANAGER_CONTACTS } from "@/data/contacts";
import { BrandMark } from "./BrandMark";
import { ContactRow } from "./ContactActions";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const { locale, dict } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#FFFFFF]/92 backdrop-blur-md transition-colors duration-300 dark:border-[#E5C100]/20 dark:bg-[#050505]/92">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-2 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          aria-label={dict.brand.homeAriaLabel}
          className="min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C100]"
        >
          <BrandMark dict={dict} size="sm" />
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher />
          <ThemeToggle />

          <div ref={containerRef} className="relative">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={() => setIsOpen((prev) => !prev)}
              className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-[#050505] bg-[#050505] px-3 text-xs font-semibold text-[#FFFFFF] transition-all duration-200 hover:border-[#E5C100] hover:bg-[#E5C100] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-[#E5C100]/65 dark:bg-[#0D0D0D] dark:text-[#FFFFFF] dark:hover:border-[#E5C100] dark:hover:bg-[#E5C100] dark:hover:text-[#050505] sm:h-10.5 sm:gap-2 sm:px-5 sm:text-sm"
            >
              <Phone
                className="h-3.5 w-3.5 text-[#E5C100] transition-colors group-hover:text-[#050505] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span>{dict.header.contactButton}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 sm:h-4 sm:w-4 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div
                id={menuId}
                role="region"
                aria-label={dict.header.contactMenuAriaLabel}
                className="absolute end-0 mt-3 w-[min(calc(100vw-2rem),400px)] rounded-2xl border border-black/15 bg-[#FAFAFA] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.16)] dark:border-[#E5C100]/35 dark:bg-[#080808] dark:shadow-[0_24px_60px_rgba(0,0,0,0.9)] sm:p-5"
              >
                <div className="mb-3 flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
                  <p className="text-sm font-bold text-[#050505] dark:text-[#E5C100]">
                    {dict.header.contactMenuHeading}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={dict.header.closeMenuAriaLabel}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/15 text-[#050505]/70 transition-colors hover:border-[#050505] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-[#E5C100] dark:border-white/10 dark:text-white/70 dark:hover:border-[#E5C100]/50 dark:hover:text-[#FFFFFF]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="max-h-[72vh] space-y-4 overflow-y-auto pe-0.5">
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#050505]/80 dark:text-white/80">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <span>{dict.header.officeManager}</span>
                    </div>
                    <ul className="space-y-2">
                      {MANAGER_CONTACTS.map((contact) => (
                        <ContactRow
                          key={contact.id}
                          contact={contact}
                          dict={dict}
                          compact
                        />
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-black/10 pt-3 dark:border-white/10">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#050505]/80 dark:text-white/80">
                      <Users
                        className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100]"
                        aria-hidden="true"
                      />
                      <span>{dict.header.officeEmployees}</span>
                    </div>
                    <ul className="space-y-2">
                      {EMPLOYEE_CONTACTS.map((contact) => (
                        <ContactRow
                          key={contact.id}
                          contact={contact}
                          dict={dict}
                          compact
                        />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
