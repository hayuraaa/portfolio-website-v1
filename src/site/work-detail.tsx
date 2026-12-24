import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRightIcon, BookIcon, ExternalIcon, GithubIcon } from "@/components/icons";
import { formatMonth } from "@/lib/format";
import { href, t, type Lang } from "@/lib/i18n";
import { getPublishedProjects } from "@/lib/projects";
import { Cover } from "./home";
import { pageMeta } from "./meta";
import { projectView } from "./project";
import { Shell } from "./shell";

type Params = Promise<{ slug: string }>;

export async function workMetadata(lang: Lang, params: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getPublishedProjects()).find((p) => p.slug === slug);
  if (!project) return { title: "Not found" };
  const v = projectView(project, lang);
  return {
    ...pageMeta(lang, `/work/${slug}`, v.name, v.summary.slice(0, 180)),
    ...(v.cover ? { openGraph: { title: v.name, description: v.summary.slice(0, 180), images: [v.cover] } } : {}),
  };
}

export async function WorkDetailPage({ lang, params }: { lang: Lang; params: Params }) {
  await connection();
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const d = t(lang);
  const project = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const v = projectView(project, lang);
  const nextView = next && projectView(next, lang);
  const completed = formatMonth(project.completedOn, lang);
  const links = [
    { url: project.demoUrl, label: d.work.demo, Icon: ExternalIcon },
    { url: project.repoUrl, label: d.work.code, Icon: GithubIcon },
    { url: project.publicationUrl, label: d.work.paper, Icon: BookIcon },
  ].filter((l) => l.url);

  return (
    <Shell lang={lang}>
      <article className="pt-10 sm:pt-14">
        <Link href={href(lang, "/")} className="text-ink-soft hover:text-ink">
          ← {d.work.back}
        </Link>
        <h1 className={`mt-6 max-w-4xl leading-[1.05] ${v.name.length > 40 ? "text-4xl sm:text-5xl" : "text-5xl sm:text-7xl"}`}>{v.name}</h1>
        {v.tagline && <p className="display mt-3 max-w-3xl text-2xl leading-tight text-ink-faint sm:text-3xl">{v.tagline}</p>}

        <Cover src={v.cover} seed={v.slug} className={`mt-10 rounded-2xl border border-rule ${v.cover ? "[&>img]:h-auto" : "h-72"}`} />

        <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="max-w-2xl">
            <p className="text-xl leading-relaxed whitespace-pre-line sm:text-2xl sm:leading-snug">{v.summary}</p>
            {v.details && (
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                {v.details
                  .split(/\r?\n/)
                  .filter((line) => line.trim())
                  .map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
              </div>
            )}
          </div>

          <aside className="space-y-7 text-lg">
            {links.length > 0 && (
              <ul className="space-y-2.5">
                {links.map(({ url, label, Icon }, i) => (
                  <li key={label}>
                    <a href={url!} target="_blank" rel="noopener noreferrer" className={`${i === 0 ? "btn-primary" : "btn-secondary"} w-full`}>
                      <Icon className="size-[18px]" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <dl className="space-y-5">
              <div>
                <dt className="font-semibold">{d.work.type}</dt>
                <dd className="text-ink-soft">{d.categories[project.category] ?? project.category}</dd>
              </div>
              {completed && (
                <div>
                  <dt className="font-semibold">{d.work.completed}</dt>
                  <dd className="text-ink-soft">{completed}</dd>
                </div>
              )}
              {project.technologies.length > 0 && (
                <div>
                  <dt className="font-semibold">{d.work.builtWith}</dt>
                  <dd className="text-ink-soft">{project.technologies.join(", ")}</dd>
                </div>
              )}
            </dl>
          </aside>
        </div>

        {v.gallery.length > 0 && (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {v.gallery.map((url, i) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener" aria-label={`${d.work.openImage} ${i + 1}`} className="paper block overflow-hidden rounded-2xl border border-rule">
                  {/* eslint-disable-next-line @next/next/no-img-element -- served from /media */}
                  <img src={url} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </article>

      {nextView && (
        <Link href={href(lang, `/work/${nextView.slug}`)} className="group mt-20 flex items-center justify-between gap-6 border-t border-rule pt-8">
          <span>
            <span className="text-ink-soft">{d.work.next}</span>
            <span className="display mt-1 block text-2xl leading-tight group-hover:text-accent sm:text-4xl">{nextView.name}</span>
          </span>
          <ArrowRightIcon className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Shell>
  );
}
