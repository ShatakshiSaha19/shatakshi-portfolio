"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FeaturedProject } from "@/data/portfolio";
import { useIsDesktop } from "@/hooks/useMedia";
import { useNearViewport } from "@/hooks/useNearViewport";
import { loadGsap } from "@/lib/gsap";
import { Motion } from "../providers/Motion";
import { BrowserFrame } from "../mocks/BrowserFrame";
import { DocuMindMock } from "../mocks/DocuMindMock";
import { InterviewIQMock } from "../mocks/InterviewIQMock";
import { GithubIcon } from "../ui/Icons";
import { MagneticButton } from "../ui/MagneticButton";
import { StreamingText } from "../ui/StreamingText";

const STEPS = ["problem", "what I built", "tech", "links"] as const;

type Props = {
  project: FeaturedProject;
  /** screenshots that actually exist in /public (checked at build) */
  shots: { src: string; alt: string }[];
  flip?: boolean;
};

/**
 * Near-full-screen showcase: the product visual is pinned (CSS sticky) while the story
 * scrolls past it. GSAP ScrollTrigger tracks which step is active and fills the progress rail.
 */
export function ProjectShowcase({ project: p, shots, flip = false }: Props) {
  const desktop = useIsDesktop();
  const [step, setStep] = useState(0);
  const stepsRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  // GSAP is only fetched once this showcase approaches the viewport
  const near = useNearViewport(stepsRef);

  useEffect(() => {
    if (!desktop || !near || !stepsRef.current) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !stepsRef.current) return;
      ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>("[data-step]", stepsRef.current!);
        items.forEach((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (self) => self.isActive && setStep(i),
          }),
        );
        ScrollTrigger.create({
          trigger: stepsRef.current,
          start: "top 62%",
          end: "bottom 62%",
          onUpdate: (self) => {
            if (railRef.current) railRef.current.style.transform = `scaleX(${self.progress})`;
          },
        });
      }, stepsRef);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [desktop, near]);

  // on mobile there is no pinning: show the richest state of the product
  const visualStep = desktop ? step : 2;
  const shot = shots.length ? shots[Math.min(visualStep, shots.length - 1)] : null;

  const visual = (
    <a
      href={p.live}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="view"
      aria-label={`Open the ${p.title} live demo (opens in a new tab)`}
      className="group block rounded-xl"
    >
      <BrowserFrame url={p.frameUrl} aspect={shot ? p.shotAspect : undefined} className="transition-transform duration-700 ease-out group-hover:-translate-y-1">
        {shot ? (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={shot.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        ) : p.mock === "documind" ? (
          <DocuMindMock step={visualStep} />
        ) : (
          <InterviewIQMock step={visualStep} />
        )}
      </BrowserFrame>
    </a>
  );

  return (
    <Motion>
      <article
        id={`project-${p.id}`}
        aria-labelledby={`project-${p.id}-title`}
        className="relative border-t border-line pt-8 md:pt-10"
      >
        {/* title block */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <p className="col-span-12 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] text-muted lg:col-span-3">
            <span className="text-accent-text">{p.index}</span>
            <span>featured</span>
            <span aria-hidden="true">·</span>
            <span>similarity {p.similarity}</span>
          </p>
          <div className={`col-span-12 lg:col-span-9 ${flip ? "md:text-right" : ""}`}>
            <h3
              id={`project-${p.id}-title`}
              className="font-display text-[clamp(3.25rem,11vw,10.5rem)] leading-[0.85] tracking-[-0.035em]"
            >
              {p.title}
            </h3>
            <StreamingText as="p" text={p.tagline} className="mt-4 text-lg text-muted md:mt-6 md:text-2xl" speed={30} />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-16 lg:gap-x-12">
          {/* pinned visual */}
          <div className={`col-span-12 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
            <div className="lg:sticky lg:top-[16vh]">
              {visual}
              <div className="mt-4 hidden items-center gap-4 lg:flex" aria-hidden="true">
                <span className="relative h-px flex-1 overflow-hidden bg-line">
                  <span ref={railRef} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
                </span>
                <span className="font-mono text-[0.65rem] tabular-nums text-muted">
                  0{step + 1} / 0{STEPS.length} · {STEPS[step]}
                </span>
              </div>
            </div>
          </div>

          {/* story steps */}
          <ol ref={stepsRef} className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
            {STEPS.map((label, i) => (
              <li
                key={label}
                data-step={i}
                className={`relative flex flex-col justify-center border-t border-line py-8 transition-colors duration-500 first:border-t-0 lg:min-h-[62vh] lg:border-t-0 lg:py-0 lg:pl-6 ${
                  desktop && step !== i ? "text-muted" : "text-fg"
                }`}
              >
                {/* active-step marker (colour shift instead of opacity keeps AA contrast) */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 origin-center transition-transform duration-500 lg:block ${
                    desktop && step === i ? "scale-y-100 bg-accent" : "scale-y-0 bg-line"
                  }`}
                />
                <p className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  <span className="text-accent-text">0{i + 1}</span> — {label}
                </p>
                {i === 0 && <p className="text-pretty text-xl leading-relaxed md:text-2xl">{p.problem}</p>}
                {i === 1 && (
                  <ul className="space-y-3.5">
                    {p.built.map((b) => (
                      <li key={b} className="flex gap-3 text-pretty text-base leading-relaxed md:text-lg">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {i === 2 && (
                  <ul className="flex flex-wrap gap-2" aria-label={`${p.title} tech stack`}>
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {i === 3 && (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <MagneticButton href={p.live} external aria-label={`${p.title} live demo (opens in a new tab)`}>
                        Live demo <ArrowUpRight size={16} aria-hidden="true" />
                      </MagneticButton>
                      {p.repo ? (
                        <MagneticButton
                          href={p.repo}
                          external
                          variant="ghost"
                          aria-label={`${p.title} source code on GitHub (opens in a new tab)`}
                        >
                          <GithubIcon size={16} /> Source
                        </MagneticButton>
                      ) : (
                        <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-line-strong px-4 font-mono text-xs text-muted">
                          <Lock size={13} aria-hidden="true" /> Private repo
                        </span>
                      )}
                    </div>
                    {p.liveNote && (
                      <p className="flex items-center gap-2 font-mono text-[0.7rem] text-muted">
                        <span
                          aria-hidden="true"
                          className="inline-block size-1.5 animate-pulse rounded-full bg-accent"
                        />
                        {p.liveNote}
                      </p>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </article>
    </Motion>
  );
}
