"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";

export default function NotFound() {
  const { dictionary, homePath } = useLocale();
  const { notFound } = dictionary;

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="card max-w-md px-10 py-12 text-center">
        <p className="eyebrow">{notFound.eyebrow}</p>
        <h1 className="mt-3 font-heading text-[32px] font-bold tracking-[-0.05em]">
          {notFound.heading}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
          {notFound.description}
        </p>
        <Link href={homePath} className="btn btn-primary mt-8">
          {notFound.backHome}
        </Link>
      </div>
    </div>
  );
}
