import { connection } from "next/server";
import type { Experience } from "@/db/schema";
import { getPublishedExperiences } from "@/lib/experiences";
import { formatMonth } from "@/lib/format";
import { pick, t, type Lang } from "@/lib/i18n";
import { getActiveProfile, mediaUrl } from "@/lib/profile";
import { ContactForm } from "./contact-form";
import { Shell, Socials } from "./shell";
import { Weave } from "./weave";

export function AboutPage({ lang }: { lang: Lang }) {
  const d = t(lang);
  return (
    <Shell lang={lang}>
      <Intro lang={lang} />
      <History lang={lang} />
      <section id="contact" className="mt-24 grid scroll-mt-8 gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-4xl sm:text-5xl">{d.about.contact}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{d.about.contactNote}</p>
          <ContactLinks />
        </div>
        <ContactForm lang={lang} />
      </section>
    </Shell>
  );
}

async function ContactLinks() {
  await connection();
  const profile = await getActiveProfile();
  return (
    <div className="mt-6">
      {profile?.email && (
        <a href={`mailto:${profile.email}`} className="text-lg font-semibold text-accent underline-offset-4 hover:underline">
          {profile.email}
        </a>
      )}
      <div className="mt-3">
        <Socials profile={profile} />
      </div>
    </div>
  );
}

async function Intro({ lang }: { lang: Lang }) {
  await connection();
  const d = t(lang);
  const profile = await getActiveProfile();
  const avatar = mediaUrl(profile?.avatar ?? null);
  return (
    <section className="grid gap-x-14 gap-y-10 pt-12 sm:pt-20 md:grid-cols-[minmax(0,22rem)_1fr]">
      <div className="paper overflow-hidden rounded-3xl">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element -- served from /media
          <img src={avatar} alt={profile?.name ?? ""} className="aspect-square w-full object-cover md:aspect-[4/5]" />
        ) : (
          <div className="aspect-square md:aspect-[4/5]">
            <Weave seed="haris" scale={10} className="block" />
          </div>
        )}
        <div className="h-5">
          <Weave seed="haris" scale={2} className="block" />
        </div>
      </div>
      <div className="self-center">
        <h1 className="text-5xl leading-[1.04] sm:text-7xl">
          {d.about.hello} <span className="text-ink-faint">{d.about.iam} {profile?.name ?? "Haris Yunanda"}</span>
        </h1>
        <p className="mt-4 text-xl font-semibold">{pick(lang, profile?.title ?? null, profile?.titleId)}</p>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink-soft">{pick(lang, profile?.description ?? null, profile?.descriptionId)}</p>
        {profile?.location && <p className="mt-5 text-lg font-medium">{profile.location}</p>}
      </div>
    </section>
  );
}

/** Hidden until there is something in Admin → Pengalaman & Pendidikan. */
async function History({ lang }: { lang: Lang }) {
  await connection();
  const d = t(lang);
  const all = await getPublishedExperiences();
  const groups = [
    { title: d.about.work, items: all.filter((e) => e.kind === "work") },
    { title: d.about.education, items: all.filter((e) => e.kind === "education") },
  ].filter((g) => g.items.length > 0);

  return groups.map((g) => (
    <section key={g.title} className="mt-24">
      <h2 className="text-3xl sm:text-4xl">{g.title}</h2>
      <ul className="mt-6 border-b border-rule">
        {g.items.map((e) => (
          <HistoryItem key={e.id} item={e} lang={lang} />
        ))}
      </ul>
    </section>
  ));
}

function HistoryItem({ item, lang }: { item: Experience; lang: Lang }) {
  const description = pick(lang, item.description, item.descriptionId);
  return (
    <li className="grid gap-x-10 gap-y-1 border-t border-rule py-6 md:grid-cols-[14rem_1fr]">
      <p className="text-ink-faint md:pt-1">
        {formatMonth(item.startOn, lang)} – {item.endOn ? formatMonth(item.endOn, lang) : t(lang).about.now}
      </p>
      <div className="max-w-2xl">
        <h3 className="text-2xl leading-tight">{pick(lang, item.role, item.roleId)}</h3>
        <p className="mt-1 text-lg font-medium">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:text-accent">
              {item.organization}
            </a>
          ) : (
            item.organization
          )}
        </p>
        {description && <p className="mt-2 text-lg leading-relaxed whitespace-pre-line text-ink-soft">{description}</p>}
      </div>
    </li>
  );
}
