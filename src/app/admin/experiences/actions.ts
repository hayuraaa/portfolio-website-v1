"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { experiences } from "@/db/schema";
import { EXPERIENCES_TAG, findExperience } from "@/lib/experiences";
import { EXPERIENCE_KINDS } from "@/lib/kinds";
import { requireUser } from "@/lib/session";


const optional = (max: number) =>
  z
    .string()
    .max(max, `Maksimal ${max} karakter.`)
    .transform((v) => v.trim() || null);
const optionalUrl = optional(500).pipe(z.url({ protocol: /^https?$/, error: "Harus berupa URL lengkap, mis. https://…" }).nullable());
const month = z.string().regex(/^\d{4}-\d{2}$/, "Isi bulan dan tahun.");
const optionalMonth = optional(7).pipe(month.nullable());

const Schema = z
  .object({
    kind: z.enum(EXPERIENCE_KINDS, { error: "Pilih salah satu jenis." }),
    role: z.string().trim().min(1, "Wajib diisi.").max(200, "Maksimal 200 karakter."),
    roleId: optional(200),
    organization: z.string().trim().min(1, "Wajib diisi.").max(200, "Maksimal 200 karakter."),
    url: optionalUrl,
    description: optional(3000),
    descriptionId: optional(3000),
    startOn: month,
    endOn: optionalMonth,
    isPublished: z.boolean(),
  })
  .refine((e) => !e.endOn || e.endOn >= e.startOn, { path: ["endOn"], message: "Tidak boleh sebelum tanggal mulai." });

export type ExperienceField = keyof z.input<typeof Schema>;
export type ExperienceState = { ok: boolean; message: string; errors?: Partial<Record<ExperienceField, string>> } | undefined;

const TEXT_FIELDS = ["kind", "role", "roleId", "organization", "url", "description", "descriptionId", "startOn", "endOn"] as const;

export async function saveExperience(_prev: ExperienceState, formData: FormData): Promise<ExperienceState> {
  await requireUser();

  const id = Number(formData.get("id")) || null;
  const current = id ? await findExperience(id) : null;
  if (id && !current) return { ok: false, message: "Data tidak ditemukan. Mungkin sudah dihapus." };

  const parsed = Schema.safeParse({
    ...Object.fromEntries(TEXT_FIELDS.map((key) => [key, String(formData.get(key) ?? "")])),
    isPublished: formData.get("isPublished") === "on",
  });
  const errors: Partial<Record<ExperienceField, string>> = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors[issue.path[0] as ExperienceField] ??= issue.message;
  }

  if (!parsed.success || Object.keys(errors).length > 0) {
    return { ok: false, message: "Ada isian yang perlu diperbaiki.", errors };
  }

  const values = parsed.data;
  if (current) {
    await db.update(experiences).set(values).where(eq(experiences.id, current.id));
  } else {
    await db.insert(experiences).values(values);
  }

  updateTag(EXPERIENCES_TAG);

  if (!current) redirect("/admin/experiences?created=1");
  return { ok: true, message: "Data tersimpan." };
}

export async function deleteExperience(formData: FormData) {
  await requireUser();
  const row = await findExperience(Number(formData.get("id")));
  if (row) {
    await db.delete(experiences).where(eq(experiences.id, row.id));

    updateTag(EXPERIENCES_TAG);
  }
  redirect("/admin/experiences?deleted=1");
}
