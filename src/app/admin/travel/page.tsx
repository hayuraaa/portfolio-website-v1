import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import { listAllMoments } from "@/lib/moments";
import { formatMonth } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const instant = false;

export const metadata: Metadata = { title: "Travel" };

export default async function MomentsAdminPage({ searchParams }: PageProps<"/admin/travel">) {
  await requireUser();
  const [rows, params] = await Promise.all([listAllMoments(), searchParams]);
  const flash = "created" in params ? "Foto ditambahkan." : "deleted" in params ? "Foto dihapus." : null;

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-medium tracking-tight">Travel</h1>
          <p className="mt-1 text-sm text-ink-soft">{rows.length} foto</p>
        </div>
        <Link href="/admin/travel/new" className="btn-primary text-sm">
          <PlusIcon className="size-4" />
          Tambah foto
        </Link>
      </div>

      {flash && (
        <p role="status" className="mt-6 rounded-lg border border-ok/30 bg-ok/10 px-4 py-2.5 text-sm text-ok">
          {flash}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-rule px-6 py-14 text-center text-ink-soft">
          Belum ada foto. Tab Travel di halaman Explore muncul setelah ada isinya.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-paper-raised">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/travel/${r.id}`} className="flex items-center gap-4 px-4 py-4 transition-colors hover:bg-paper-sunk sm:px-5">
                {/* eslint-disable-next-line @next/next/no-img-element -- /media file */}
                <img src={`/media/${r.image}`} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.title}</p>
                  <p className="mt-0.5 truncate font-mono text-xs text-ink-faint">
                    {[r.place, formatMonth(r.takenOn)].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${r.isPublished ? "bg-ok/15 text-ok" : "bg-paper-sunk text-ink-faint"}`}>
                  {r.isPublished ? "Tayang" : "Draft"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
