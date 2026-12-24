import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findMoment } from "@/lib/moments";
import { requireUser } from "@/lib/session";
import { DeleteItem } from "../../delete-item";
import { deleteMoment } from "../actions";
import { MomentForm } from "../form";

export const instant = false;

export const metadata: Metadata = { title: "Travel" };

/** /admin/travel/new adds, /admin/travel/<id> edits. */
export default async function EditMomentPage({ params }: PageProps<"/admin/travel/[id]">) {
  await requireUser();
  const { id } = await params;
  const row = id === "new" ? null : await findMoment(Number(id));
  if (id !== "new" && !row) notFound();

  return (
    <div className="max-w-4xl pb-28">
      <Link href="/admin/travel" className="text-sm text-ink-soft hover:text-ink">
        ← Travel
      </Link>
      <h1 className="mt-3 mb-8 font-serif text-4xl font-medium tracking-tight">{row?.title ?? "Foto baru"}</h1>
      <MomentForm key={id} row={row} />
      {row && <DeleteItem id={row.id} title={row.title} noun="foto" note="Foto dan penjelasannya dihapus dan tidak bisa dikembalikan." action={deleteMoment} />}
    </div>
  );
}
