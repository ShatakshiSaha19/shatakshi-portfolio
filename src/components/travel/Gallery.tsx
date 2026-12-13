"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResolvedPhoto } from "@/lib/travel-assets";
import { TripVisual } from "./TripVisual";

type Props = { photos: ResolvedPhoto[]; tripTitle: string; seed: string };

/**
 * Photo grid + lightbox. The lightbox is a native modal <dialog>: it traps focus,
 * closes on Esc and returns focus to the thumbnail that opened it.
 * Arrow keys and horizontal swipes move between photos.
 */
export function Gallery({ photos, tripTitle, seed }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + count) % count), [count]);

  const openAt = (i: number) => {
    setIndex(i);
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  if (!count) return null;
  const photo = photos[index];

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${tripTitle} photos`}>
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 && count > 2 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}>
            <button
              type="button"
              onClick={() => openAt(i)}
              data-cursor="view"
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-xl border border-line bg-surface"
              aria-label={`Open photo ${i + 1} of ${count}: ${p.alt}`}
            >
              <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                <TripVisual
                  image={p}
                  alt={p.alt}
                  label={`${i + 1}.jpg`}
                  seed={`${seed}-${i}`}
                  sizes={i === 0 && count > 2 ? "(min-width:1024px) 66vw, (min-width:640px) 100vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${tripTitle}: photo viewer`}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-bg/95 p-0 text-fg backdrop:bg-black/80"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
              <p className="font-mono text-xs text-muted tabular-nums" aria-live="polite">
                {index + 1} / {count}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="flex size-11 items-center justify-center rounded-full border border-line-strong hover:border-fg"
                aria-label="Close photo viewer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <figure className="relative flex min-h-0 flex-1 flex-col px-2 pb-4 md:px-20">
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg">
                <TripVisual
                  key={photo.src}
                  image={photo}
                  alt={photo.alt}
                  label={`${index + 1}.jpg`}
                  seed={`${seed}-${index}`}
                  sizes="100vw"
                  fit="contain"
                />
              </div>
              {photo.caption && (
                <figcaption className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted">{photo.caption}</figcaption>
              )}
            </figure>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg/70 hover:border-fg md:flex"
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg/70 hover:border-fg md:flex"
                  aria-label="Next photo"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
                <p className="pb-4 text-center font-mono text-[0.65rem] text-muted md:hidden">swipe for more</p>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
