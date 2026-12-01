export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const siteUrl = "https://www.ifateam.dev";

export const localeMeta: Record<
  Locale,
  {
    label: string;
    shortLabel: string;
    ogLocale: string;
    path: string;
  }
> = {
  en: {
    label: "English",
    shortLabel: "EN",
    ogLocale: "en_US",
    path: "/",
  },
  vi: {
    label: "Tiếng Việt",
    shortLabel: "VI",
    ogLocale: "vi_VN",
    path: "/vi",
  },
};

export function getLocaleFromPathname(pathname: string | null): Locale {
  if (!pathname) return defaultLocale;
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/vi" || normalized.startsWith("/vi/")) {
    return "vi";
  }
  return defaultLocale;
}

export function getLocaleHomePath(locale: Locale): string {
  return localeMeta[locale].path;
}

export function getLocaleHashHref(locale: Locale, hash: `#${string}`): string {
  return locale === "vi" ? `/vi${hash}` : `/${hash}`;
}
