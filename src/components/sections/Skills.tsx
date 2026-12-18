"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { skillGroups } from "@/data/portfolio";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMedia";
import { SectionHeader } from "../ui/SectionHeader";

/** deterministic scatter per tag */
function scatter(seed: number) {
  const s = Math.sin(seed * 12.9898) * 43758.5453;
  const r = s - Math.floor(s);
  const s2 = Math.sin(seed * 78.233) * 12543.123;
  const r2 = s2 - Math.floor(s2);
  return { x: (r - 0.5) * 900, y: (r2 - 0.5) * 520, rot: (r - 0.5) * 24 };
}

function Tag({
  label,
  seed,
  progress,
  drift,
  compact,
}: {
  label: string;
  seed: number;
  progress: MotionValue<number>;
  drift: boolean;
  /** phones: a tighter scatter, so tags stay near the screen */
  compact: boolean;
}) {
  const s = scatter(seed);
  const x = s.x * (compact ? 0.38 : 1);
  const y = s.y * (compact ? 0.5 : 1);
  const rot = s.rot * (compact ? 1.6 : 1);
  const tx = useTransform(progress, [0, 1], [drift ? x : 0, 0]);
  const ty = useTransform(progress, [0, 1], [drift ? y : 0, 0]);
  const tr = useTransform(progress, [0, 1], [drift ? rot : 0, 0]);
  return (
    <motion.li
      style={{ x: tx, y: ty, rotate: tr }}
      className="rounded-full border border-line-strong bg-bg/80 px-3.5 py-1.5 font-mono text-[0.78rem] text-fg transition-colors hover:border-accent-text hover:text-accent-text md:text-sm"
    >
      {label}
    </motion.li>
  );
}

/** One cluster. On phones the groups stack, so each one gathers on its own scroll progress. */
function Group({
  id,
  className,
  shared,
  compact,
  children,
}: {
  id: string;
  className: string;
  shared: MotionValue<number>;
  compact: boolean;
  children: (progress: MotionValue<number>) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "start 50%"] });
  return (
    <div ref={ref} id={id} data-anchor className={className}>
      {children(compact ? scrollYProgress : shared)}
    </div>
  );
}

/**
 * Skills as a vector cluster: tags start scattered through the space and gather into
 * their groups as they scroll into place. Reduced motion: clean grouped layout.
 */
export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 768px)");
  const reduce = useReducedMotion();
  // false on the server: it sends the tidy layout, the browser scatters it
  const inBrowser = useMediaQuery("all");
  const drift = inBrowser && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 25%"] });

  // each group's first seed, so every tag keeps its own fixed scatter
  const firstSeed = skillGroups.map((_, i) => 1 + skillGroups.slice(0, i).reduce((n, g) => n + g.skills.length, 0));
  // asymmetric placement of the five clusters on a 12-col grid
  const spans = [
    "md:col-span-5",
    "md:col-span-4 md:col-start-7",
    "md:col-span-6 md:col-start-2",
    "md:col-span-5 md:col-start-8",
    "md:col-span-7 md:col-start-4",
  ];

  return (
    <section
      id="skills"
      data-section="skills"
      aria-labelledby="skills-title"
      className="overflow-x-clip px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          id="skills-title"
          index="05"
          file="skills"
          similarity="0.93"
          title={
            <>
              Skills<span className="text-accent-text">.</span>
            </>
          }
        />

        <div ref={ref} className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24 md:gap-y-20">
          {skillGroups.map((g, gi) => (
            <Group
              key={g.id}
              id={`skills-${g.id}`}
              className={`col-span-12 ${spans[gi % spans.length]}`}
              shared={scrollYProgress}
              compact={!desktop}
            >
              {(progress) => (
              <>
              <h3 className="mb-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <span className="font-display text-3xl md:text-4xl">{g.label}</span>
                <span className="font-mono text-[0.65rem] text-muted">
                  {g.skills.length} skills
                </span>
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s, si) => (
                  <Tag key={s} label={s} seed={firstSeed[gi] + si} progress={progress} drift={drift} compact={!desktop} />
                ))}
              </ul>
              </>
              )}
            </Group>
          ))}
        </div>
      </div>
    </section>
  );
}
