import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findExperience } from "@/lib/experiences";
import { EXPERIENCE_KINDS } from "@/lib/kinds";
import { requireUser } from "@/lib/session";
import { DeleteItem } from "../../delete-item";
import { deleteExperience } from "../actions";
import { ExperienceForm } from "../form";

export const instant = false;

export const metadata: Metadata = { title: "Pengalaman & Pendidikan" };

/** /admin/experiences/new adds, /admin/experiences/<id> edits. */
export default async function EditExperiencePage({ params, searchParams }: PageProps<"/admin/experiences/[id]">) {
  await requireUser();
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const kind = EXPERIENCE_KINDS.find((k) => k === query.kind) ?? EXPERIENCE_KINDS[0];
  const row = id === "new" ? null : await findExperience(Number(id));
  if (id !== "new" && !row) notFound();

  return (
    <div className="max-w-4xl pb-28">
      <Link href="/admin/experiences" className="text-sm text-ink-soft hover:text-ink">
        ← Pengalaman & Pendidikan
      </Link>
      <h1 className="mt-3 mb-8 font-serif text-4xl font-medium tracking-tight">{row?.role ?? (kind === "education" ? "Pendidikan baru" : "Pengalaman baru")}</h1>
      <ExperienceForm key={id} row={row} kind={kind} />
      {row && <DeleteItem id={row.id} title={row.role} noun={row.kind === "education" ? "pendidikan" : "pengalaman"} note="Data dihapus dan tidak bisa dikembalikan." action={deleteExperience} />}
    </div>
  );
}
