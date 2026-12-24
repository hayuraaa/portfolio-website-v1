"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRightIcon, CloseIcon, ExternalIcon } from "@/components/icons";

export type Photo = {
  id: number;
  src: string;
  /** width / height */
  ratio: number;
  title: string;
  meta: string;
  story: string | null;
  url: string | null;
};

type Labels = { close: string; previous: string; next: string; link: string };

/** Photos only, in rows of equal height whatever their shape (see .photo-rows). The story opens on click. */
export function TravelGallery({ photos, labels }: { photos: Photo[]; labels: Labels }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = open === null ? null : photos[open];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photo && !dialog.open) dialog.showModal();
    if (!photo && dialog.open) dialog.close();
  }, [photo]);

  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };
  const round = "rounded-full bg-paper-sunk p-3 text-ink transition-colors hover:bg-rule";

  return (
    <>
      <ul className="photo-rows">
        {photos.map((p, i) => (
          <li key={p.id} style={{ "--ratio": p.ratio } as CSSProperties}>
            <button type="button" onClick={() => setOpen(i)} aria-label={p.title} className="paper group block size-full cursor-pointer overflow-hidden rounded-xl bg-paper-sunk">
              {/* eslint-disable-next-line @next/next/no-img-element -- served from /media */}
              <img
                src={p.src}
                alt=""
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={photo?.title}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        // A click on the dialog itself, not its content, is a click on the backdrop.
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        className="photo-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-fit max-w-[min(72rem,calc(100vw-1.5rem))] overflow-auto rounded-3xl bg-paper-raised text-ink"
      >
        {photo && (
          <div className={`grain ${photo.ratio < 1.15 ? "md:grid md:grid-cols-[auto_21rem]" : "lg:grid lg:grid-cols-[minmax(0,1fr)_21rem]"}`}>
            <div className="paper mx-auto w-fit">
              {/* eslint-disable-next-line @next/next/no-img-element -- served from /media */}
              <img
                key={photo.id}
                src={photo.src}
                alt={photo.title}
                className={`block max-w-full bg-paper-sunk object-contain ${photo.ratio < 1.15 ? "max-h-[62dvh] md:max-h-[calc(100dvh-1.5rem)]" : "max-h-[62dvh] lg:max-h-[calc(100dvh-1.5rem)]"}`}
              />
            </div>
            <div className="flex flex-col gap-6 p-6 sm:p-8">
              <div aria-live="polite">
                <h3 className="text-3xl leading-tight">{photo.title}</h3>
                {photo.meta && <p className="mt-2 font-medium">{photo.meta}</p>}
                {photo.story && <p className="mt-4 text-lg leading-relaxed whitespace-pre-line text-ink-soft">{photo.story}</p>}
                {photo.url && (
                  <a href={photo.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline">
                    {labels.link}
                    <ExternalIcon className="size-4" />
                  </a>
                )}
              </div>
              <div className="mt-auto flex items-center gap-2">
                {photos.length > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className={round}>
                      <ArrowRightIcon className="size-5 rotate-180" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label={labels.next} className={round}>
                      <ArrowRightIcon className="size-5" />
                    </button>
                  </>
                )}
                <button type="button" onClick={() => setOpen(null)} aria-label={labels.close} className={`ml-auto ${round}`}>
                  <CloseIcon className="size-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
