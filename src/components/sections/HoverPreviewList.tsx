"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MinorProject } from "@/data/portfolio";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";
import { Motion } from "../providers/Motion";
import { SmartLink } from "../ui/SmartLink";

type Row = MinorProject & { hasPreview: boolean };

/** Generated preview tile, used until a real screenshot exists. */
function PreviewTile({ p, i }: { p: MinorProject; i: number }) {
  const hues = ["#c6ff3d", "#ede8df", "#c6ff3d", "#ede8df"];
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#121216] p-5 text-[#ede8df]">
      <div
        className="absolute -right-10 -top-10 size-48 rounded-full opacity-25 blur-2xl"
        style={{ background: hues[i % hues.length] }}
      />
      <span className="relative font-mono text-[0.6rem] text-white/70">
        {p.kind} · {p.year}
      </span>
      <span className="relative font-display text-4xl italic leading-none">{p.title}</span>
      <span className="relative font-mono text-[0.6rem] text-[#c6ff3d]">{p.stack.join(" · ")}</span>
    </div>
  );
}

/** Compact interactive list: a floating preview follows the cursor; rows expand for details. */
export function HoverPreviewList({ rows }: { rows: Row[] }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cfg = reduce ? { stiffness: 1000, damping: 100 } : { stiffness: 180, damping: 22, mass: 0.6 };
  const sx = useSpring(x, cfg);
  const sy = useSpring(y, cfg);

  useEffect(() => {
    const onExpand = (e: Event) => setOpen((e as CustomEvent<string>).detail);
    window.addEventListener("expand-project", onExpand);
    return () => window.removeEventListener("expand-project", onExpand);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <Motion>
      <div className="relative">
        <ul
          ref={listRef}
          className="border-t border-line"
          onPointerMove={fine ? onMove : undefined}
          onPointerLeave={() => setHover(null)}
        >
          {rows.map((p, i) => {
            const isOpen = open === p.id;
            return (
              <li
                key={p.id}
                id={`project-${p.id}`}
                data-anchor
                className="border-b border-line"
                onPointerEnter={() => setHover(i)}
              >
                <h3>
                  <button
                    type="button"
                    data-cursor="view"
                    aria-expanded={isOpen}
                    aria-controls={`project-${p.id}-panel`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-1 py-6 text-left md:py-8"
                  >
                    <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">0{i + 1}</span>
                    <span className="col-span-8 font-display text-[clamp(1.9rem,4.8vw,4rem)] leading-[1] tracking-[-0.02em] transition-[transform,color] duration-500 group-hover:text-accent-text md:col-span-5 md:group-hover:translate-x-3">
                      {p.title}
                    </span>
                    <span className="col-span-2 flex justify-end md:order-last md:col-span-1">
                      <span
                        className={`flex size-9 items-center justify-center rounded-full border border-line-strong transition-transform duration-500 ${
                          isOpen ? "rotate-45 bg-accent text-accent-ink" : ""
                        }`}
                      >
                        <Plus size={16} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="col-span-10 col-start-3 text-sm text-muted md:col-span-3 md:col-start-auto">
                      {p.summary}
                    </span>
                    <span className="col-span-10 col-start-3 font-mono text-[0.68rem] text-muted md:col-span-2 md:col-start-auto md:text-right">
                      {p.kind} · {p.year}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`project-${p.id}-panel`}
                      role="region"
                      aria-label={`${p.title} details`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-x-4 gap-y-6 pb-8">
                        <ul className="col-span-12 space-y-2 md:col-span-6 md:col-start-2">
                          {p.details.map((d) => (
                            <li key={d} className="flex gap-3 text-pretty leading-relaxed">
                              <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                              {d}
                            </li>
                          ))}
                        </ul>
                        <div className="col-span-12 flex flex-col gap-4 md:col-span-4 md:col-start-9">
                          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                            {p.stack.map((s) => (
                              <li
                                key={s}
                                className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem]"
                              >
                                {s}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-4 text-sm">
                            {p.links.map((l) => (
                              <SmartLink
                                key={l.label}
                                href={l.href}
                                className="border-b border-line-strong pb-0.5 hover:border-fg"
                                aria-label={`${p.title} — ${l.label}`}
                              >
                                {l.label}
                              </SmartLink>
                            ))}
                          </div>
                          {/* mobile gets the preview inline since there is no hover */}
                          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line md:hidden">
                            {p.hasPreview ? (
                              <Image
                                src={p.preview}
                                alt={`${p.title} screenshot`}
                                fill
                                sizes="100vw"
                                className="object-cover"
                              />
                            ) : (
                              <PreviewTile p={p} i={i} />
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* floating cursor-follow preview (desktop) */}
        {fine && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
            style={{ x: sx, y: sy }}
          >
            <AnimatePresence>
              {hover !== null && open !== rows[hover]?.id && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative ml-8 mt-[-120px] h-[200px] w-[320px] overflow-hidden rounded-xl border border-line-strong shadow-2xl"
                >
                  {rows.map((p, i) => (
                    <div
                      key={p.id}
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{ opacity: i === hover ? 1 : 0 }}
                    >
                      {p.hasPreview ? (
                        <Image src={p.preview} alt="" fill sizes="320px" className="object-cover" />
                      ) : (
                        <PreviewTile p={p} i={i} />
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </Motion>
  );
}
