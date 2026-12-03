"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_STORAGE_KEY,
  type Locale,
  localizePath,
} from "@/i18n/config";
import { useLocale } from "./LocaleProvider";

function persistLocalePreference(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors
  }
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

export function LanguageSwitcher() {
  const { locale, dict } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    persistLocalePreference(locale);
  }, [locale]);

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

  function handleSelectLocale(targetLocale: Locale) {
    setIsOpen(false);
    persistLocalePreference(targetLocale);

    if (targetLocale === locale) {
      return;
    }

    const nextPath = localizePath(pathname || `/${locale}`, targetLocale);
    router.push(nextPath);
  }

  const options: ReadonlyArray<{ id: Locale; label: string }> = [
    { id: "ar", label: dict.languageSwitcher.arabicLabel },
    { id: "en", label: dict.languageSwitcher.englishLabel },
  ];

  const activeLabel =
    locale === "ar"
      ? dict.languageSwitcher.arabicLabel
      : dict.languageSwitcher.englishLabel;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-haspopup="listbox"
        aria-label={dict.languageSwitcher.ariaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/15 bg-[#FFFFFF] px-3 text-xs font-semibold text-[#050505] transition-all duration-200 hover:border-[#E5C100] hover:bg-[#E5C100]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-[#E5C100]/45 dark:bg-[#0D0D0D] dark:text-[#FFFFFF] dark:hover:border-[#E5C100] dark:hover:bg-[#141414] sm:h-10.5 sm:px-3.5 sm:text-sm"
      >
        <Globe
          className="h-3.5 w-3.5 text-[#050505] dark:text-[#E5C100] sm:h-4 sm:w-4"
          aria-hidden="true"
        />
        {/* <span>{activeLabel}</span> */}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          id={menuId}
          role="listbox"
          aria-label={dict.languageSwitcher.menuAriaLabel}
          className="absolute end-0 mt-2.5 w-36 overflow-hidden rounded-xl border border-black/15 bg-[#FAFAFA] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.14)] dark:border-[#E5C100]/35 dark:bg-[#080808] dark:shadow-[0_16px_40px_rgba(0,0,0,0.85)]"
        >
          {options.map((option) => {
            const isActive = option.id === locale;

            return (
              <li key={option.id} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => handleSelectLocale(option.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-[#E5C100] text-[#050505]"
                      : "text-[#050505] hover:bg-black/5 dark:text-[#FFFFFF] dark:hover:bg-white/10"
                  }`}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
