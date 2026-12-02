import { OFFICE_IDENTITY } from "@/data/contacts";
import type { Dictionary } from "@/i18n/dictionaries";

interface BrandMarkProps {
  dict: Dictionary;
  size?: "sm" | "md";
}

export function BrandMark({ dict, size = "sm" }: BrandMarkProps) {
  const avatarDimension =
    size === "sm" ? "h-10 w-10 text-xs" : "h-12 w-12 text-sm";

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${avatarDimension} flex shrink-0 items-center justify-center rounded-full border border-[#E5C100] bg-[#050505] font-bold tracking-widest text-[#E5C100] shadow-[0_0_20px_rgba(229,193,0,0.16)] dark:border-[#E5C100]/75 dark:bg-[#0B0B0B]`}
        style={{ borderRadius: "50%" }}
        aria-hidden="true"
      >
        <span dir="ltr">{OFFICE_IDENTITY.monogram}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-base font-bold tracking-tight text-[#050505] transition-colors duration-300 dark:text-[#FFFFFF] sm:text-xl">
          {dict.brand.officeName}
        </span>
        <span className="text-[11px] font-semibold tracking-wide text-[#404040] transition-colors duration-300 dark:text-[#E5C100]/90">
          {dict.brand.tagline}
        </span>
      </div>
    </div>
  );
}
