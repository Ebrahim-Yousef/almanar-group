"use client";

import { useState } from "react";
import Image from "next/image";
import type { PropertyImage } from "@/data/properties";
import { useLocale } from "./LocaleProvider";

interface PropertyGalleryProps {
  images: readonly PropertyImage[];
  categoryLabel: string;
}

export function PropertyGallery({
  images,
  categoryLabel,
}: PropertyGalleryProps) {
  const { dict } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/15 bg-[#111111] shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:border-[#E5C100]/30 dark:bg-[#0B0B0B] dark:shadow-none">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          quality={90}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#E5C100]/65 bg-[#050505]/85 px-3.5 py-1 text-xs font-bold text-[#E5C100] backdrop-blur-sm">
            {categoryLabel}
          </span>
          <span className="rounded-full border border-white/25 bg-[#050505]/85 px-3 py-1 text-xs font-semibold text-[#FFFFFF] backdrop-blur-sm">
            {dict.demoProperties.cardDemoTag} {dict.demoProperties.demoBadgeCode}
          </span>
        </div>
      </div>

      {images.length > 1 && (
        <div
          className="grid grid-cols-3 gap-3"
          role="group"
          aria-label={dict.propertyDetails.galleryAriaLabel}
        >
          {images.map((image, index) => {
            const isSelected = index === activeIndex;

            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${dict.propertyDetails.showImageAriaPrefix} ${index + 1}`}
                aria-pressed={isSelected}
                className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C100] ${
                  isSelected
                    ? "border-[#E5C100] ring-2 ring-[#E5C100]/60"
                    : "border-black/15 opacity-75 hover:border-[#E5C100] hover:opacity-100 dark:border-white/15 dark:opacity-70 dark:hover:border-[#E5C100]/50"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 20vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
