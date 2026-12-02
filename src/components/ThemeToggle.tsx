"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import {
  getActiveTheme,
  subscribeToTheme,
  type ThemeMode,
  toggleTheme,
} from "@/lib/theme";
import { useLocale } from "./LocaleProvider";

export function ThemeToggle() {
  const { dict } = useLocale();
  const theme = useSyncExternalStore<ThemeMode>(
    subscribeToTheme,
    getActiveTheme,
    () => "dark"
  );

  const isDark = theme === "dark";
  const label = isDark
    ? dict.themeToggle.switchToLight
    : dict.themeToggle.switchToDark;

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={label}
      aria-pressed={!isDark}
      title={label}
      className="group relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/15 bg-[#FFFFFF] text-[#050505] transition-all duration-300 hover:border-[#E5C100] hover:bg-[#E5C100]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] dark:border-[#E5C100]/45 dark:bg-[#0D0D0D] dark:text-[#E5C100] dark:hover:border-[#E5C100] dark:hover:bg-[#E5C100] dark:hover:text-[#050505] sm:h-10.5 sm:w-10.5"
    >
      <Sun
        className="h-[18px] w-[18px] scale-0 -rotate-90 opacity-0 transition-all duration-300 ease-out dark:scale-100 dark:rotate-0 dark:opacity-100"
        aria-hidden="true"
      />
      <Moon
        className="absolute h-[18px] w-[18px] scale-100 rotate-0 opacity-100 transition-all duration-300 ease-out dark:scale-0 dark:rotate-90 dark:opacity-0"
        aria-hidden="true"
      />
    </button>
  );
}
