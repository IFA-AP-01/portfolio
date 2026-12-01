"use client";

import type { ProjectStatus } from "@/lib/data";
import { useLocale } from "@/context/locale-context";

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const { dictionary } = useLocale();
  return <span className="tech-pill shrink-0">{dictionary.projects.status[status]}</span>;
}
