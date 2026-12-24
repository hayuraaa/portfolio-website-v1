"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { href, t, type Lang } from "@/lib/i18n";
import { Logo } from "./logo";

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const d = t(lang);
  const path = pathname.replace(/^\/id(?=\/|$)/, "") || "/";
  const items = [
    { label: d.nav.work, to: "/", active: path === "/" || path.startsWith("/work") },
    { label: d.nav.explore, to: "/explore", active: path.startsWith("/explore") || path.startsWith("/blog") },
    { label: d.nav.about, to: "/about", active: path.startsWith("/about") },
  ];
  const pill = "rounded-full px-3 py-2 text-[15px] font-medium transition-colors sm:px-4 sm:text-base";

  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-5 pt-5 sm:px-8 sm:pt-7">
      <a href="#main" className="sr-only focus:not-sr-only">
        {d.skip}
      </a>
      <Link href={href(lang, "/")} aria-label="Haris Yunanda" className="mr-auto">
        <Logo className="size-11" />
      </Link>

      <nav aria-label="Main" className="order-last -mx-3 w-[calc(100%+1.5rem)] md:order-none md:mx-0 md:w-auto">
        <ul className="flex justify-between gap-1 md:justify-start">
          {items.map((item) => (
            <li key={item.to}>
              <Link
                href={href(lang, item.to)}
                aria-current={item.active ? "page" : undefined}
                className={`${pill} inline-block ${item.active ? "bg-paper-sunk text-ink" : "text-ink-soft hover:text-ink"}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            {/* Plain link: /resume redirects to the PDF, which the router can't prefetch. */}
            <a href="/resume" className={`${pill} inline-block text-ink-soft hover:text-ink`}>
              {d.nav.resume}
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-1 md:border-l md:border-rule md:pl-4">
        {(["en", "id"] as const).map((l) => (
          <Link
            key={l}
            href={href(l, path)}
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            aria-label={l === "en" ? "English" : "Bahasa Indonesia"}
            className={`rounded-full px-2.5 py-2 text-sm font-medium uppercase transition-colors ${
              l === lang ? "text-ink underline decoration-(--thread) decoration-[3px] underline-offset-6" : "text-ink-faint hover:text-ink"
            }`}
          >
            {l}
          </Link>
        ))}
        <ThemeToggle className="rounded-full p-2.5 text-ink-soft hover:bg-paper-sunk hover:text-ink" />
      </div>
    </header>
  );
}
