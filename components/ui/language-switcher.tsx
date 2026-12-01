"use client";

import Link from "next/link";
import { localeMeta, locales } from "@/lib/i18n/config";
import { useLocale } from "@/context/locale-context";

export default function LanguageSwitcher({
  onSelect,
}: {
  onSelect?: () => void;
}) {
  const { locale, dictionary } = useLocale();

  return (
    <div
      role="group"
      aria-label={dictionary.languageSwitcher.ariaLabel}
      className="inline-flex items-center rounded-[10px] bg-canvas p-0.5 text-[13px] font-medium"
    >
      {locales.map((loc) => {
        const meta = localeMeta[loc];
        if (loc === locale) {
          return (
            <span
              key={loc}
              aria-current="true"
              className="rounded-[8px] bg-surface px-2 py-1 text-ink shadow-[0_1px_2px_rgba(17,17,17,0.06)]"
            >
              {meta.shortLabel}
            </span>
          );
        }
        return (
          <Link
            key={loc}
            href={meta.path}
            hrefLang={loc}
            lang={loc}
            aria-label={meta.label}
            onClick={onSelect}
            className="rounded-[8px] px-2 py-1 text-ink/55 transition-colors duration-150 hover:text-ink"
          >
            {meta.shortLabel}
          </Link>
        );
      })}
    </div>
  );
}
