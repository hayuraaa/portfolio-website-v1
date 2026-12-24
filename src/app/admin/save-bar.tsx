/** The bar pinned to the bottom of an admin form. */
export function SaveBar({
  state,
  pending,
  isNew,
}: {
  state: { ok: boolean; message: string } | undefined;
  pending: boolean;
  isNew: boolean;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-rule bg-paper-raised/95 backdrop-blur-sm md:left-64">
      <div className="flex items-center justify-end gap-4 px-4 py-3 sm:px-8 lg:px-12">
        {state && (
          <p role="status" className={`mr-auto text-sm ${state.ok ? "text-ok" : "text-accent"}`}>
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Menyimpan…" : isNew ? "Tambah" : "Simpan perubahan"}
        </button>
      </div>
    </div>
  );
}
