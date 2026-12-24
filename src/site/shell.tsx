import localFont from "next/font/local";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, MailIcon, XIcon } from "@/components/icons";
import type { Profile } from "@/db/schema";
import { t, type Lang } from "@/lib/i18n";
import { getActiveProfile } from "@/lib/profile";
import { HashScroll } from "./hash-scroll";
import { Header } from "./header";
import { Weave } from "./weave";

const bricolage = localFont({ src: "../fonts/bricolage.woff2", variable: "--font-bricolage", weight: "200 800" });
const hanken = localFont({ src: "../fonts/hanken.woff2", variable: "--font-hanken", weight: "100 900" });

/** Frame for every page of the current site. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const d = t(lang);
  return (
    <div lang={lang} className={`site ${bricolage.variable} ${hanken.variable} flex min-h-dvh flex-col`}>
      <Header lang={lang} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">
        {/* Data is read per request (served from cache), so builds never need the database. */}
        <Suspense fallback={<div className="min-h-[80dvh]" />}>
          {children}
          <HashScroll />
        </Suspense>
      </main>
      <footer className="mt-28">
        <div className="h-6 overflow-hidden">
          <Weave seed="haris" scale={3} className="block" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-8 text-ink-soft sm:px-8">
          <p>{d.footer.line}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/v2" className="underline decoration-rule underline-offset-4 hover:text-ink">
              {d.footer.old}
            </Link>
            <Suspense>
              <FooterSocials />
            </Suspense>
          </div>
        </div>
      </footer>
    </div>
  );
}

async function FooterSocials() {
  await connection();
  return <Socials profile={await getActiveProfile()} />;
}

export function Socials({ profile }: { profile: Profile | null }) {
  const links = [
    { name: "Email", url: profile?.email && `mailto:${profile.email}`, Icon: MailIcon },
    { name: "GitHub", url: profile?.githubUrl, Icon: GithubIcon },
    { name: "LinkedIn", url: profile?.linkedinUrl, Icon: LinkedinIcon },
    { name: "Instagram", url: profile?.instagramUrl, Icon: InstagramIcon },
    { name: "X", url: profile?.twitterUrl, Icon: XIcon },
    { name: "Website", url: profile?.websiteUrl, Icon: GlobeIcon },
  ];
  return (
    <ul className="-ml-2 flex">
      {links.map(
        ({ name, url, Icon }) =>
          url && (
            <li key={name}>
              <a
                href={url}
                aria-label={name}
                title={name}
                {...(url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block rounded-full p-2.5 text-ink transition-colors hover:bg-paper-sunk"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ),
      )}
    </ul>
  );
}
