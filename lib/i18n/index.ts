import type { Metadata } from "next";
import {
  capabilityGroupEntries,
  heroStatItems,
  projectEntries,
  testimonialEntries,
  type CapabilityGroup,
  type FeaturedProject,
  type Testimonial,
} from "@/lib/data";
import { localeMeta, type Locale } from "./config";
import { en } from "./dictionaries/en";
import { vi } from "./dictionaries/vi";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  vi,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export function getLocalizedHeroStats(locale: Locale) {
  const dict = getDictionary(locale);
  return heroStatItems.map((item) => ({
    id: item.id,
    value: item.value,
    label: dict.hero.stats[item.id],
  }));
}

export function getLocalizedProjects(locale: Locale): FeaturedProject[] {
  const dict = getDictionary(locale);
  return projectEntries.map((entry) => ({
    ...entry,
    ...dict.projects.items[entry.slug],
  }));
}

export function getLocalizedTestimonials(locale: Locale): Testimonial[] {
  const dict = getDictionary(locale);
  return testimonialEntries.map((entry) => ({
    ...entry,
    ...dict.testimonials.items[entry.id],
  }));
}

export function getLocalizedCapabilities(locale: Locale): CapabilityGroup[] {
  const dict = getDictionary(locale);
  return capabilityGroupEntries.map((entry) => {
    const group = dict.capabilities.groups[entry.id];
    return {
      id: entry.id,
      title: group.title,
      blurb: group.blurb,
      items: group.items.map((name) => ({ name })),
    };
  });
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const meta = localeMeta[locale];
  const alternateLocales = (Object.keys(localeMeta) as Locale[])
    .filter((loc) => loc !== locale)
    .map((loc) => localeMeta[loc].ogLocale);

  return {
    title: {
      absolute: dict.meta.title,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["https://cdn.ifateam.dev/thumnail-ifa.jpg"],
      siteName: dict.meta.title,
      locale: meta.ogLocale,
      alternateLocale: alternateLocales,
      url: meta.path,
      type: "website",
    },
    alternates: {
      canonical: meta.path,
      languages: {
        en: localeMeta.en.path,
        vi: localeMeta.vi.path,
        "x-default": localeMeta.en.path,
      },
    },
  };
}
