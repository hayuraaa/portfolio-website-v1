import Link from "next/link";
import { connection } from "next/server";
import { ArrowRightIcon } from "@/components/icons";
import type { Project } from "@/db/schema";
import { href, t, type Lang } from "@/lib/i18n";
import { getActiveProfile, mediaUrl } from "@/lib/profile";
import { getPublishedProjects } from "@/lib/projects";
import { HeroGreeting } from "./hero-greeting";
import { projectView } from "./project";
import { Shell, Socials } from "./shell";
import { Weave } from "./weave";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang}>
      <Hero lang={lang} />
      <Work lang={lang} />
    </Shell>
  );
}

async function Hero({ lang }: { lang: Lang }) {
  await connection();
  const d = t(lang);
  const profile = await getActiveProfile();
  const name = (profile?.name ?? "Haris Yunanda").split(" ")[0];
  const avatar = mediaUrl(profile?.avatar ?? null);

  return (
    <section className="grid gap-x-12 gap-y-12 pt-12 pb-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_1px_20rem] lg:pb-24">
      <div className="flex flex-col justify-between gap-12">
        <div className="text-[2.6rem] leading-[1.06] sm:text-6xl xl:text-7xl">
          <HeroGreeting greeting={`${d.hero.hello} ${name}`} lines={d.hero.lines} />
        </div>
        <dl className="grid max-w-xl gap-6 text-lg sm:grid-cols-2">
          {profile?.location && (
            <div>
              <dt className="font-semibold">{d.hero.based}</dt>
              <dd className="text-ink-soft">{profile.location}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">{d.hero.focus}</dt>
            <dd className="text-ink-soft">{d.hero.focusValue}</dd>
          </div>
        </dl>
      </div>

      <div aria-hidden className="h-px bg-rule lg:h-auto" />

      <div className="text-lg leading-relaxed">
        {avatar && (
          <div className="paper mb-6 size-32 overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- served from /media, sizes unknown */}
            <img src={avatar} alt={profile?.name ?? ""} className="size-full object-cover" />
          </div>
        )}
        <p className="font-semibold">{d.hero.meet}</p>
        <p className="mt-1 text-ink-soft">{d.hero.intro}</p>
        {profile?.isAvailable && (
          <p className="mt-5 flex items-center gap-2.5 text-base font-medium">
            <span className="size-2.5 rounded-full bg-ok" />
            {d.hero.available}
          </p>
        )}
        <div className="mt-4">
          <Socials profile={profile} />
        </div>
      </div>
    </section>
  );
}

export function Cover({ src, seed, className = "" }: { src: string | null; seed: string; className?: string }) {
  return (
    <div className={`paper overflow-hidden bg-paper-sunk ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- served from /media
        <img
          src={src}
          alt=""
          loading="lazy"
          className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      ) : (
        <Weave seed={seed} scale={8} className="block" />
      )}
    </div>
  );
}

async function Work({ lang }: { lang: Lang }) {
  await connection();
  const d = t(lang);
  const projects = await getPublishedProjects();
  if (projects.length === 0) return <p className="text-lg text-ink-soft">{d.work.empty}</p>;

  // Four highlights; any others marked as featured join the list below. None marked: the first four.
  const starred = projects.filter((p) => p.isFeatured);
  const featured = (starred.length > 0 ? starred : projects).slice(0, 4);
  const rest = projects.filter((p) => !featured.includes(p));

  return (
    <>
      <section aria-labelledby="work">
        <h2 id="work" className="sr-only">
          {d.work.title}
        </h2>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featured.map((p) => (
            <FeaturedCard key={p.id} project={p} lang={lang} />
          ))}
        </ul>
      </section>

      {rest.length > 0 && (
        <section aria-labelledby="more" className="mt-24">
          <h2 id="more" className="text-3xl sm:text-4xl">
            {d.work.more}
          </h2>
          <ul className="mt-6 border-b border-rule">
            {rest.map((p) => (
              <Row key={p.id} project={p} lang={lang} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function Meta({ project, lang }: { project: Project; lang: Lang }) {
  const year = project.completedOn?.slice(0, 4);
  return (
    <>
      {t(lang).categories[project.category] ?? project.category}
      {year && <>, {year}</>}
    </>
  );
}

function FeaturedCard({ project, lang }: { project: Project; lang: Lang }) {
  const v = projectView(project, lang);
  return (
    // id: old links like /projects#slug land here.
    <li id={v.slug} className="scroll-mt-8">
      <Link href={href(lang, `/work/${v.slug}`)} className="group block">
        <Cover src={v.cover} seed={v.slug} className="aspect-[16/10] rounded-2xl" />
        <div className="mt-5">
          <h3 className="text-2xl leading-tight group-hover:text-accent sm:text-3xl">{v.name}</h3>
          {v.tagline && <p className="mt-1 text-lg font-medium">{v.tagline}</p>}
          <p className="mt-2 line-clamp-3 text-ink-soft">{v.summary}</p>
          <p className="mt-3 font-medium">
            <Meta project={project} lang={lang} />
          </p>
        </div>
      </Link>
    </li>
  );
}

function Row({ project, lang }: { project: Project; lang: Lang }) {
  const v = projectView(project, lang);
  return (
    <li id={v.slug} className="scroll-mt-8 border-t border-rule">
      <Link href={href(lang, `/work/${v.slug}`)} className="group flex items-center gap-4 py-4 sm:gap-6">
        <Cover src={v.cover} seed={v.slug} className="h-16 w-24 shrink-0 rounded-lg sm:h-20 sm:w-32" />
        <div className="min-w-0 flex-1 lg:grid lg:grid-cols-[1fr_14rem] lg:items-center lg:gap-6">
          <div>
            <h3 className="line-clamp-2 text-lg leading-snug group-hover:text-accent sm:text-xl">{v.name}</h3>
            {v.tagline && <p className="line-clamp-1 text-ink-soft">{v.tagline}</p>}
          </div>
          <p className="mt-0.5 text-ink-faint lg:mt-0">
            <Meta project={project} lang={lang} />
          </p>
        </div>
        <ArrowRightIcon className="hidden size-5 shrink-0 text-ink-faint transition-transform group-hover:translate-x-1 group-hover:text-accent sm:block" />
      </Link>
    </li>
  );
}
