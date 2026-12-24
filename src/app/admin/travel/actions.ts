"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { moments } from "@/db/schema";
import { MOMENTS_TAG, findMoment } from "@/lib/moments";
import { requireUser } from "@/lib/session";
import { checkUpload, deleteUpload, hasFile, saveUpload, UPLOAD_KINDS } from "@/lib/uploads";

const optional = (max: number) =>
  z
    .string()
    .max(max, `Maksimal ${max} karakter.`)
    .transform((v) => v.trim() || null);
const optionalUrl = optional(500).pipe(z.url({ protocol: /^https?$/, error: "Harus berupa URL lengkap, mis. https://…" }).nullable());
const month = z.string().regex(/^\d{4}-\d{2}$/, "Isi bulan dan tahun.");
const optionalMonth = optional(7).pipe(month.nullable());

const Schema = z.object({
  title: z.string().trim().min(1, "Judul wajib diisi.").max(200, "Maksimal 200 karakter."),
  titleId: optional(200),
  caption: optional(2000),
  captionId: optional(2000),
  place: optional(120),
  url: optionalUrl,
  takenOn: optionalMonth,
  isPublished: z.boolean(),
});

export type MomentField = keyof z.input<typeof Schema> | "image";
export type MomentState = { ok: boolean; message: string; errors?: Partial<Record<MomentField, string>> } | undefined;

const TEXT_FIELDS = ["title", "titleId", "caption", "captionId", "place", "url", "takenOn"] as const;

export async function saveMoment(_prev: MomentState, formData: FormData): Promise<MomentState> {
  await requireUser();

  const id = Number(formData.get("id")) || null;
  const current = id ? await findMoment(id) : null;
  if (id && !current) return { ok: false, message: "Foto tidak ditemukan. Mungkin sudah dihapus." };

  const parsed = Schema.safeParse({
    ...Object.fromEntries(TEXT_FIELDS.map((key) => [key, String(formData.get(key) ?? "")])),
    isPublished: formData.get("isPublished") === "on",
  });
  const errors: Partial<Record<MomentField, string>> = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors[issue.path[0] as MomentField] ??= issue.message;
  }

  const image = formData.get("image");
  if (hasFile(image)) {
    const problem = checkUpload(image, UPLOAD_KINDS.momentImage);
    if (problem) errors.image = problem;
  } else if (!current) {
    errors.image = "Pilih foto dulu.";
  }

  if (!parsed.success || Object.keys(errors).length > 0) {
    return { ok: false, message: "Ada isian yang perlu diperbaiki.", errors };
  }

  const stored = hasFile(image) ? await saveUpload(image, UPLOAD_KINDS.momentImage) : current!.image;
  // Measured by the form in the browser; the gallery lays photos out by their shape.
  const size = (key: string) => Math.min(Math.max(Math.trunc(Number(formData.get(key))) || 0, 0), 20000) || null;
  const shape = hasFile(image) ? { width: size("width"), height: size("height") } : {};
  const values = { ...parsed.data, ...shape, image: stored };
  if (current) {
    await db.update(moments).set(values).where(eq(moments.id, current.id));
  } else {
    await db.insert(moments).values(values);
  }
  if (current && stored !== current.image) await deleteUpload(current.image);
  updateTag(MOMENTS_TAG);

  if (!current) redirect("/admin/travel?created=1");
  return { ok: true, message: "Foto tersimpan." };
}

export async function deleteMoment(formData: FormData) {
  await requireUser();
  const row = await findMoment(Number(formData.get("id")));
  if (row) {
    await db.delete(moments).where(eq(moments.id, row.id));
    await deleteUpload(row.image);
    updateTag(MOMENTS_TAG);
  }
  redirect("/admin/travel?deleted=1");
}
