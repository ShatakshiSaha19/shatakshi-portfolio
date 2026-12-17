"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { Certification } from "@/data/portfolio";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";

/** Certificate-style tile drawn in code, shown until the real image is added. */
function CertArt({ c, large = false }: { c: Certification; large?: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[#f6f3ec] p-[6%] text-[#141418]">
      <div className="flex items-center justify-between">
        <span className={`font-mono uppercase tracking-[0.18em] text-black/65 ${large ? "text-xs" : "text-[0.5rem]"}`}>
          certificate of completion
        </span>
        <Award size={large ? 28 : 16} className="text-[#4a6600]" aria-hidden="true" />
      </div>
      <div>
        <p className={`font-display leading-[1.05] ${large ? "text-4xl" : "text-[1.05rem]"}`}>{c.title}</p>
        <p className={`mt-2 text-black/70 ${large ? "text-base" : "text-[0.6rem]"}`}>{c.issuer}</p>
      </div>
      <div
        className={`flex items-end justify-between border-t border-black/15 pt-2 font-mono text-black/70 ${large ? "text-xs" : "text-[0.5rem]"}`}
      >
        <span>Shatakshi Saha</span>
        <span>{c.date}</span>
      </div>
    </div>
  );
}

export function CertCard({ c, hasImage, className = "" }: { c: Certification; hasImage: boolean; className?: string }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const hovered = useMotionValue(0);
  const glareOpacity = useSpring(hovered, { stiffness: 200, damping: 30 });
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 200, damping: 20 });
  const glare = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.14), transparent 55%)`,
  );
  const tilt = fine && !reduce;

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    hovered.set(1);
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    hovered.set(0);
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <li id={`cert-${c.id}`} data-anchor className={`[perspective:1000px] ${className}`}>
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" } : undefined}
        className="relative flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-3"
      >
        {tilt && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
            style={{ background: glare, opacity: glareOpacity }}
          />
        )}
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          data-cursor="view"
          className="group relative block w-full overflow-hidden rounded-xl border border-line text-left"
          style={{ aspectRatio: hasImage ? (c.imageAspect ?? 1.414) : 1.414 }}
          aria-label={`View certificate: ${c.title}`}
        >
          {hasImage ? (
            <Image
              src={c.image}
              alt={c.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <CertArt c={c} />
          )}
          <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={14} aria-hidden="true" />
          </span>
        </button>

        <div
          className="flex flex-1 flex-col px-2 pb-2 pt-5"
          style={tilt ? { transform: "translateZ(30px)" } : undefined}
        >
          <p className="font-mono text-[0.68rem] text-muted">
            {c.issuer} · <time>{c.date}</time>
          </p>
          <h3 className="mt-2 font-display text-[1.65rem] leading-[1.08] md:text-3xl">{c.title}</h3>
          {c.instructor && <p className="mt-2 text-sm text-muted">Taught by {c.instructor}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
            <dl className="font-mono text-[0.68rem]">
              <dt className="text-muted">Credential ID</dt>
              <dd className="text-fg">{c.credentialId ?? (c.verifyUrl ? c.verifyUrl.split("/").pop() : "—")}</dd>
            </dl>
            <div className="flex flex-wrap gap-2">
              {c.pdf && (
                <a
                  href={c.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-medium text-fg transition-colors hover:border-fg"
                  aria-label={`Open the original ${c.title} certificate PDF (opens in a new tab)`}
                >
                  PDF <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {c.verifyUrl && (
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-fg hover:text-bg"
                  aria-label={`Verify ${c.title} on ${c.issuer.split(" (")[0]} (opens in a new tab)`}
                >
                  Verify <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>

      <dialog
        ref={dialog}
        aria-label={c.title}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(1100px,calc(100vw-1.5rem))] max-w-none rounded-2xl border border-line-strong bg-surface p-0"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <p className="truncate font-mono text-xs text-muted">
            {c.issuer} · {c.date}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-surface-2"
            aria-label="Close certificate"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div
          className="relative max-h-[80vh] w-full bg-bg"
          style={{ aspectRatio: hasImage ? (c.imageAspect ?? 1.414) : 1.414 }}
        >
          {hasImage ? (
            <Image
              src={c.image}
              alt={c.imageAlt}
              fill
              sizes="(min-width: 1100px) 1100px, 100vw"
              className="object-contain"
            />
          ) : (
            <CertArt c={c} large />
          )}
        </div>
      </dialog>
    </li>
  );
}
