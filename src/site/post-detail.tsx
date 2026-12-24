import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Markdown } from "@/components/markdown";
import { formatDay } from "@/lib/format";
import { href, t, type Lang } from "@/lib/i18n";
import { excerptOf, getPublishedPost, getPublishedPosts, readingMinutes } from "@/lib/posts";
import { mediaUrl } from "@/lib/profile";
import { pageMeta } from "./meta";
import { Shell } from "./shell";

type Params = Promise<{ slug: string }>;

export async function postMetadata(lang: Lang, params: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Not found" };
  const description = excerptOf(post, 160);
  const cover = mediaUrl(post.coverImage);
  return {
    ...pageMeta(lang, `/blog/${slug}`, post.title, description),
    openGraph: {
      type: "article",
      title: post.title,
      description,
      publishedTime: post.publishedOn,
      tags: post.tags,
      ...(cover ? { images: [cover] } : {}),
    },
  };
}

export async function PostDetailPage({ lang, params }: { lang: Lang; params: Params }) {
  await connection();
  const { slug } = await params;
  const [post, all] = await Promise.all([getPublishedPost(slug), getPublishedPosts()]);
  if (!post) notFound();

  const d = t(lang);
  // `all` is newest first: the previous index is the newer post.
  const index = all.findIndex((p) => p.id === post.id);
  const near = [
    { label: d.post.older, post: all[index + 1] },
    { label: d.post.newer, post: index > 0 ? all[index - 1] : undefined },
  ].filter((n) => n.post);
  const cover = mediaUrl(post.coverImage);

  return (
    <Shell lang={lang}>
      <article className="mx-auto max-w-3xl pt-10 sm:pt-14">
        <Link href={href(lang, "/explore#blog")} className="text-ink-soft hover:text-ink">
          ← {d.post.back}
        </Link>
        <h1 className="mt-6 text-4xl leading-[1.08] sm:text-6xl">{post.title}</h1>
        <p className="mt-5 text-lg text-ink-soft">
          <time dateTime={post.publishedOn}>{formatDay(post.publishedOn, lang)}</time>, {readingMinutes(post.content)} {d.explore.minutes}
        </p>
        {cover && (
          <div className="paper mt-10 overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- served from /media */}
            <img src={cover} alt="" className="w-full" />
          </div>
        )}
        {post.excerpt && <p className="mt-10 text-xl leading-relaxed font-medium sm:text-2xl sm:leading-snug">{post.excerpt}</p>}
        <Markdown className="mt-8">{post.content}</Markdown>
        {post.tags.length > 0 && <p className="mt-10 text-ink-faint">{post.tags.map((tag) => `#${tag}`).join("  ")}</p>}
      </article>

      {near.length > 0 && (
        <nav className="mx-auto mt-16 grid max-w-3xl gap-8 border-t border-rule pt-8 sm:grid-cols-2">
          {near.map(({ label, post: p }) => (
            <Link key={label} href={href(lang, `/blog/${p!.slug}`)} className="group">
              <span className="text-ink-soft">{label}</span>
              <span className="display mt-1 block text-xl leading-snug group-hover:text-accent">{p!.title}</span>
            </Link>
          ))}
        </nav>
      )}
    </Shell>
  );
}
