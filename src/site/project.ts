import type { Project } from "@/db/schema";
import { pick, type Lang } from "@/lib/i18n";
import { mediaUrl } from "@/lib/profile";

/** "WikiJelajah: A Web-Based Tool" -> ["WikiJelajah", "A Web-Based Tool"] */
export function splitTitle(title: string): [string, string | null] {
  const m = title.match(/^(.{3,32}?)(?::| \||\s[-–—])\s+(.+)$/);
  return m ? [m[1], m[2]] : [title, null];
}

export function projectView(p: Project, lang: Lang) {
  const [name, tagline] = splitTitle(pick(lang, p.title, p.titleId)!);
  return {
    slug: p.slug,
    name,
    tagline,
    summary: pick(lang, p.summary, p.summaryId)!,
    details: pick(lang, p.details, p.detailsId),
    cover: mediaUrl(p.coverImage),
    gallery: p.gallery.map((g) => mediaUrl(g)!),
    year: p.completedOn?.slice(0, 4) ?? null,
  };
}
