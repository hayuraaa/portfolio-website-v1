import type { Metadata } from "next";
import { href, type Lang } from "@/lib/i18n";

/** Title, description, and links between the two language versions. */
export function pageMeta(lang: Lang, path: string, title: string | undefined, description?: string): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: href(lang, path),
      languages: { en: href("en", path), id: href("id", path), "x-default": href("en", path) },
    },
  };
}
