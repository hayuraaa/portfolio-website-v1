import Link from "next/link";
import { connection } from "next/server";
import { ExternalIcon } from "@/components/icons";
import type { Certificate, Moment, Post } from "@/db/schema";
import { getPublishedCertificates } from "@/lib/certificates";
import { formatDay, formatMonth } from "@/lib/format";
import { href, pick, t, type Lang } from "@/lib/i18n";
import { getPublishedMoments } from "@/lib/moments";
import { excerptOf, getPublishedPosts, readingMinutes } from "@/lib/posts";
import { mediaUrl } from "@/lib/profile";
import { ExploreTabs, type Tab } from "./explore-tabs";
import { Shell } from "./shell";
import { TravelGallery, type Photo } from "./travel-gallery";
import { Weave } from "./weave";

export function ExplorePage({ lang }: { lang: Lang }) {
  const d = t(lang).explore;
  return (
    <Shell lang={lang}>
      <header className="pt-12 pb-10 sm:pt-20">
        <h1 className="text-5xl leading-none sm:text-7xl">{d.title}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink-soft">{d.intro}</p>
      </header>
      <Collections lang={lang} />
    </Shell>
  );
}

/** A tab appears only once it has something in it. */
async function Collections({ lang }: { lang: Lang }) {
  await connection();
  const d = t(lang).explore;
  const [moments, posts, certificates] = await Promise.all([getPublishedMoments(), getPublishedPosts(), getPublishedCertificates()]);

  const tabs = [
    posts.length > 0 && { id: "blog", panel: <Posts posts={posts} lang={lang} /> },
    certificates.length > 0 && { id: "certificates", panel: <Certificates items={certificates} lang={lang} /> },
    moments.length > 0 && { id: "travel", panel: <TravelGallery photos={moments.map((m) => photoView(m, lang))} labels={d} /> },
  ].filter((x) => x !== false);

  if (tabs.length === 0) return <p className="text-lg text-ink-soft">{d.empty}</p>;
  return (
    <ExploreTabs
      label={d.title}
      tabs={tabs.map((x): Tab => {
        const id = x.id as keyof typeof d.tabs;
        return { ...x, label: d.tabs[id], note: d[id] };
      })}
    />
  );
}

function photoView(m: Moment, lang: Lang): Photo {
  return {
    id: m.id,
    src: mediaUrl(m.image)!,
    // Unknown shape (measured on upload): assume a common landscape photo.
    ratio: m.width && m.height ? m.width / m.height : 1.5,
    title: pick(lang, m.title, m.titleId)!,
    meta: [m.place, formatMonth(m.takenOn, lang)].filter(Boolean).join(", "),
    story: pick(lang, m.caption, m.captionId),
    url: m.url,
  };
}

function Posts({ posts, lang }: { posts: Post[]; lang: Lang }) {
  const d = t(lang);
  return (
    <ul className="border-b border-rule">
      {posts.map((p) => (
        <li key={p.id} className="border-t border-rule">
          <Link href={href(lang, `/blog/${p.slug}`)} className="group grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[12rem_1fr]">
            <p className="text-ink-faint lg:pt-1.5">
              <time dateTime={p.publishedOn}>{formatDay(p.publishedOn, lang)}</time>
              <span className="lg:hidden">, </span>
              <span className="lg:block">
                {readingMinutes(p.content)} {d.explore.minutes}
              </span>
            </p>
            <div className="max-w-3xl">
              <h3 className="text-2xl leading-tight group-hover:text-accent sm:text-3xl">{p.title}</h3>
              <p className="mt-2 text-lg text-ink-soft">{excerptOf(p)}</p>
              <p className="mt-2 font-medium">{d.categories[p.category] ?? p.category}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Certificates({ items, lang }: { items: Certificate[]; lang: Lang }) {
  const d = t(lang);
  const thisMonth = new Date().toISOString().slice(0, 7);
  return (
    <ul className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => {
        const image = mediaUrl(c.image);
        const expired = !!c.expiresOn && c.expiresOn < thisMonth;
        return (
          <li key={c.id}>
            <div className="paper aspect-[1.414] overflow-hidden rounded-2xl border border-rule bg-paper-sunk">
              {image ? (
                <a href={image} target="_blank" rel="noopener" aria-label={`${d.explore.view}: ${c.title}`} className="block size-full">
                  {/* eslint-disable-next-line @next/next/no-img-element -- served from /media */}
                  <img src={image} alt="" loading="lazy" className="size-full object-cover object-top" />
                </a>
              ) : (
                <Weave seed={c.issuer} scale={7} className="block" />
              )}
            </div>
            <h3 className="mt-4 text-xl leading-snug">{c.title}</h3>
            <p className="mt-1 text-ink-soft">{c.issuer}</p>
            <p className="mt-1 font-medium">
              {d.categories[c.kind] ?? c.kind}, {formatMonth(c.issuedOn, lang)}
            </p>
            {c.expiresOn && (
              <p className="text-ink-faint">
                {expired ? d.explore.expired : d.explore.validUntil} {formatMonth(c.expiresOn, lang)}
              </p>
            )}
            {c.credentialId && <p className="text-ink-faint">ID {c.credentialId}</p>}
            {c.credentialUrl && (
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${d.explore.verify}: ${c.title}`}
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
              >
                {d.explore.verify}
                <ExternalIcon className="size-4" />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
