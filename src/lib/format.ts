import type { Lang } from "./i18n";

const LOCALES: Record<Lang, string> = { en: "en-US", id: "id-ID" };
const formats = (options: Intl.DateTimeFormatOptions) => ({
  en: new Intl.DateTimeFormat(LOCALES.en, { ...options, timeZone: "UTC" }),
  id: new Intl.DateTimeFormat(LOCALES.id, { ...options, timeZone: "UTC" }),
});

const monthFormat = formats({ month: "short", year: "numeric" });

/** "2025-07" -> "Jul 2025" */
export function formatMonth(value: string | null, lang: Lang = "en") {
  if (!value || !/^\d{4}-\d{2}$/.test(value)) return null;
  return monthFormat[lang].format(new Date(`${value}-01T00:00:00Z`));
}

const dayFormat = formats({ day: "numeric", month: "short", year: "numeric" });

/** "2025-06-12" -> "Jun 12, 2025" */
export function formatDay(value: string | null, lang: Lang = "en") {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  return dayFormat[lang].format(new Date(`${value}T00:00:00Z`));
}
