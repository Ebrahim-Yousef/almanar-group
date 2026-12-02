"use client";

import { useState } from "react";
import {
  type CategoryFilterId,
  PROPERTY_CATEGORY_FILTERS,
} from "@/data/categories";
import { useLocale } from "./LocaleProvider";

interface CategoriesSectionProps {
  /** Controlled selection prop reserved for future property filtering */
  selectedCategory?: CategoryFilterId;
  /** Controlled callback reserved for future property filtering */
  onSelectCategory?: (category: CategoryFilterId) => void;
}

export function CategoriesSection({
  selectedCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const { dict } = useLocale();
  const [internalSelected, setInternalSelected] =
    useState<CategoryFilterId>("all");

  const activeCategory = selectedCategory ?? internalSelected;

  function handleSelect(categoryId: CategoryFilterId) {
    if (selectedCategory === undefined) {
      setInternalSelected(categoryId);
    }
    onSelectCategory?.(categoryId);
  }

  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-[#FAFAFA] py-10 transition-colors duration-300 dark:bg-[#050505] sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col items-center text-center sm:mb-7">
          <h2
            id="categories-heading"
            className="text-lg font-bold tracking-tight text-[#050505] dark:text-[#FFFFFF] sm:text-xl"
          >
            {dict.categories.heading}
          </h2>
        </div>

        <div
          role="group"
          aria-label={dict.categories.groupAriaLabel}
          className="flex items-center gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:pb-0"
        >
          {PROPERTY_CATEGORY_FILTERS.map((category) => {
            const isSelected = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelect(category.id)}
                className={`shrink-0 rounded-full border px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] ${
                  isSelected
                    ? "border-[#E5C100] bg-[#E5C100] text-[#050505] shadow-[0_6px_20px_rgba(229,193,0,0.22)]"
                    : "border-black/15 bg-transparent text-[#050505]/80 hover:border-[#E5C100] hover:bg-[#E5C100]/12 hover:text-[#050505] dark:border-white/15 dark:bg-[#0B0B0B]/80 dark:text-white/80 dark:hover:border-[#E5C100]/65 dark:hover:bg-[#141414] dark:hover:text-[#FFFFFF]"
                }`}
              >
                {dict.categories[category.labelKey]}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
