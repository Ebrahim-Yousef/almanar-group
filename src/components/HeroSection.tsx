import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

interface HeroSectionProps {
  dict: Dictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative h-[400px] w-full overflow-hidden border-b border-black/15 bg-[#050505] dark:border-[#E5C100]/15 md:h-[496px] lg:h-[590px]"
    >
      <Image
        src="/images/hero-almanar.jpg"
        alt={dict.hero.imageAlt}
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-[32%_center] md:object-center"
      />

      {/* Multi-stop neutral black overlays preserve architectural details while ensuring readable typography */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-l from-[#050505]/82 via-[#050505]/35 to-transparent ltr:bg-gradient-to-r"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <span className="h-px w-8 bg-[#E5C100]" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wide text-[#E5C100] sm:text-sm">
              {dict.hero.eyebrow}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-2xl leading-snug font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl sm:leading-tight lg:text-5xl"
          >
            {dict.hero.headlineStart}{" "}
            <span className="text-[#E5C100]">{dict.hero.headlineAccent}</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-base lg:text-lg">
            {dict.hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
