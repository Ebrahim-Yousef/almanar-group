export const LOCALES = ["ar", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_STORAGE_KEY = "almanar-locale";
export const LOCALE_COOKIE_NAME = "almanar-locale";

export function isValidLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function getLocaleDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Replaces the leading locale segment (/ar or /en) in a pathname while
 * preserving nested routes such as /properties/[slug].
 */
export function localizePath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = cleanPath.split("/");

  if (segments[1] && isValidLocale(segments[1])) {
    segments[1] = targetLocale;
    return segments.join("/") || `/${targetLocale}`;
  }

  return cleanPath === "/"
    ? `/${targetLocale}`
    : `/${targetLocale}${cleanPath}`;
}
