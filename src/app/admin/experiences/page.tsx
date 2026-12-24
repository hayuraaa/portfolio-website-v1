import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import type { Experience } from "@/db/schema";
import { listAllExperiences } from "@/lib/experiences";
import { formatMonth } from "@/lib/format";
import { EXPERIENCE_KINDS } from "@/lib/kinds";
import { requireUser } from "@/lib/session";

export const instant = false;

export const metadata: Metadata = { title: "Pengalaman & Pendidikan" };

const COPY = {
  work: { title: "Pengalaman kerja", add: "Tambah pengalaman", empty: "Belum ada pengalaman kerja." },
  education: { title: "Pendidikan", add: "Tambah pendidikan", empty: "Belum ada pendidikan." },
};

export default async function ExperiencesAdminPage({ searchParams }: PageProps<"/admin/experiences">) {
  await requireUser();
  const [rows, params] = await Promise.all([listAllExperiences(), searchParams]);
  const flash = "created" in params ? "Data ditambahkan." : "deleted" in params ? "Data dihapus." : null;

  return (
    <div className="max-w-5xl">
      <h1 className="font-serif text-4xl font-medium tracking-tight">Pengalaman & Pendidikan</h1>
      <p className="mt-1 text-sm text-ink-soft">Tampil di halaman About. Bagian yang masih kosong tidak ditampilkan.</p>

      {flash && (
        <p role="status" className="mt-6 rounded-lg border border-ok/30 bg-ok/10 px-4 py-2.5 text-sm text-ok">
          {flash}
        </p>
      )}

      {EXPERIENCE_KINDS.map((kind) => (
        <section key={kind} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium">{COPY[kind].title}</h2>
            <Link href={`/admin/experiences/new?kind=${kind}`} className="btn-primary text-sm">
              <PlusIcon className="size-4" />
              {COPY[kind].add}
            </Link>
          </div>
          <List rows={rows.filter((r) => r.kind === kind)} empty={COPY[kind].empty} />
        </section>
      ))}
    </div>
  );
}

function List({ rows, empty }: { rows: Experience[]; empty: string }) {
  if (rows.length === 0) {
    return <p className="mt-4 rounded-2xl border border-dashed border-rule px-6 py-10 text-center text-ink-soft">{empty}</p>;
  }
  return (
    <ul className="mt-4 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-paper-raised">
      {rows.map((r) => (
        <li key={r.id}>
          <Link href={`/admin/experiences/${r.id}`} className="flex items-center gap-4 px-4 py-4 transition-colors hover:bg-paper-sunk sm:px-5">
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{r.role}</p>
              <p className="mt-0.5 truncate font-mono text-xs text-ink-faint">
                {r.organization} · {formatMonth(r.startOn)} – {formatMonth(r.endOn) ?? "sekarang"}
              </p>
            </div>
            <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${r.isPublished ? "bg-ok/15 text-ok" : "bg-paper-sunk text-ink-faint"}`}>
              {r.isPublished ? "Tayang" : "Draft"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
