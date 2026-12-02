import { notFound } from "next/navigation";
import { CategoriesSection } from "@/components/CategoriesSection";
import { DemoPropertiesSection } from "@/components/DemoPropertiesSection";
import { HeroSection } from "@/components/HeroSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] transition-colors duration-300 dark:bg-[#050505]">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection dict={dict} />
        <CategoriesSection />
        <DemoPropertiesSection locale={lang} dict={dict} />
      </main>
      <SiteFooter />
    </div>
  );
}
