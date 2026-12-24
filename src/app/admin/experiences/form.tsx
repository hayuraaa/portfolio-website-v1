"use client";

import { startTransition, useActionState } from "react";
import type { Experience } from "@/db/schema";
import { EXPERIENCE_KINDS, KIND_LABELS } from "@/lib/kinds";
import { Field, Section } from "../form-parts";
import { SaveBar } from "../save-bar";
import { saveExperience } from "./actions";

export function ExperienceForm({ row, kind }: { row: Experience | null; kind: string }) {
  const [state, action, pending] = useActionState(saveExperience, undefined);
  const errors = state?.errors ?? {};

  return (
    <form
      // startTransition keeps typed values when validation fails (a plain form action resets inputs).
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {row && <input type="hidden" name="id" value={row.id} />}
      <Section title="Data" note="Tampil di halaman About, yang terbaru di atas.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Jenis" error={errors.kind}>
            <select name="kind" defaultValue={row?.kind ?? kind} className="field">
              {EXPERIENCE_KINDS.map((k) => (
                <option key={k} value={k}>
                  {KIND_LABELS[k]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Perusahaan atau kampus" error={errors.organization}>
            <input name="organization" defaultValue={row?.organization ?? ""} required className="field" />
          </Field>
          <Field label="Posisi atau jurusan" error={errors.role}>
            <input name="role" defaultValue={row?.role ?? ""} required className="field" />
          </Field>
          <Field label="Posisi atau jurusan (Indonesia)" hint="Opsional." error={errors.roleId}>
            <input name="roleId" defaultValue={row?.roleId ?? ""} className="field" />
          </Field>
          <Field label="Mulai" error={errors.startOn}>
            <input name="startOn" defaultValue={row?.startOn ?? ""} type="month" placeholder="2024-01" required className="field" />
          </Field>
          <Field label="Selesai" hint="Kosongkan kalau masih berjalan; di situs tertulis Now / Sekarang." error={errors.endOn}>
            <input name="endOn" defaultValue={row?.endOn ?? ""} type="month" placeholder="2025-12" className="field" />
          </Field>
          <Field label="Tautan" hint="Opsional." error={errors.url}>
            <input name="url" defaultValue={row?.url ?? ""} type="url" placeholder="https://…" className="field" />
          </Field>
        </div>
        <Field label="Deskripsi" error={errors.description}>
          <textarea name="description" rows={4} defaultValue={row?.description ?? ""} className="field resize-y" />
        </Field>
        <Field label="Deskripsi (Indonesia)" hint="Opsional. Kosong berarti memakai yang utama." error={errors.descriptionId}>
          <textarea name="descriptionId" rows={4} defaultValue={row?.descriptionId ?? ""} className="field resize-y" />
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
