"use client";

import { startTransition, useActionState } from "react";
import type { Moment } from "@/db/schema";
import { Field, FILE_INPUT, Section } from "../form-parts";
import { SaveBar } from "../save-bar";
import { saveMoment } from "./actions";

const LONGEST_SIDE = 2200;

/**
 * Shrinks the photo before upload and notes its size. Re-encoding also drops the metadata,
 * such as the GPS position phones store. If the browser can't read the file, it goes as is.
 */
async function preparePhoto(data: FormData) {
  const file = data.get("image");
  if (!(file instanceof File) || file.size === 0) return;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, LONGEST_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
    if (!blob) return;
    data.set("image", new File([blob], "photo.jpg", { type: "image/jpeg" }));
    data.set("width", String(canvas.width));
    data.set("height", String(canvas.height));
  } catch {
    // The server checks type and size either way.
  }
}

export function MomentForm({ row }: { row: Moment | null }) {
  const [state, action, pending] = useActionState(saveMoment, undefined);
  const errors = state?.errors ?? {};

  return (
    <form
      // startTransition keeps typed values when validation fails (a plain form action resets inputs).
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
          await preparePhoto(data);
          startTransition(() => action(data));
        });
      }}
    >
      {row && <input type="hidden" name="id" value={row.id} />}
      <Section title="Penjelasan" note="Muncul saat foto diklik di halaman Explore.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Bulan" error={errors.takenOn}>
            <input name="takenOn" defaultValue={row?.takenOn ?? ""} type="month" placeholder="2026-08" className="field" />
          </Field>
          <Field label="Judul" error={errors.title}>
            <input name="title" defaultValue={row?.title ?? ""} required className="field" />
          </Field>
          <Field label="Judul (Indonesia)" hint="Opsional." error={errors.titleId}>
            <input name="titleId" defaultValue={row?.titleId ?? ""} className="field" />
          </Field>
          <Field label="Tempat" hint="Mis. Danau Toba, Indonesia." error={errors.place}>
            <input name="place" defaultValue={row?.place ?? ""} className="field" />
          </Field>
          <Field label="Tautan" hint="Opsional." error={errors.url}>
            <input name="url" defaultValue={row?.url ?? ""} type="url" placeholder="https://…" className="field" />
          </Field>
        </div>
        <Field label="Cerita" error={errors.caption}>
          <textarea name="caption" rows={4} defaultValue={row?.caption ?? ""} className="field resize-y" />
        </Field>
        <Field label="Cerita (Indonesia)" hint="Opsional. Kosong berarti memakai yang utama." error={errors.captionId}>
          <textarea name="captionId" rows={4} defaultValue={row?.captionId ?? ""} className="field resize-y" />
        </Field>
      </Section>
      <Section title="Foto" note="Tegak atau mendatar, bebas. JPG, PNG, atau WebP; otomatis dikecilkan dan data lokasinya dihapus.">
        {row && (
          // eslint-disable-next-line @next/next/no-img-element -- /media file
          <img src={`/media/${row.image}`} alt="" className="max-h-64 w-fit rounded-xl border border-rule" />
        )}
        <Field label={row ? "Ganti foto" : "Pilih foto"} error={errors.image}>
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={FILE_INPUT} />
        </Field>
      </Section>
      <Section title="Tampilan">
        <label className="flex items-center gap-3 text-sm font-medium">
          <input name="isPublished" type="checkbox" defaultChecked={row?.isPublished ?? true} className="size-4" />
          Tayangkan di situs
        </label>
      </Section>
      <SaveBar state={state} pending={pending} isNew={!row} />
    </form>
  );
}
