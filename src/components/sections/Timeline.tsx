"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { TimelineItem } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useMedia";
import { useNearViewport } from "@/hooks/useNearViewport";
import { loadGsap } from "@/lib/gsap";
import { Motion } from "../providers/Motion";

/** Vertical timeline whose spine draws itself as you scroll. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const near = useNearViewport(ref);

  useEffect(() => {
    if (!near || !ref.current || !lineRef.current) return;
    if (reduce) {
      lineRef.current.style.transform = "scaleY(1)";
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !ref.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-node]", ref.current!).forEach((node) =>
          ScrollTrigger.create({
            trigger: node,
            start: "top 62%",
            onEnter: () => node.setAttribute("data-lit", "true"),
            onLeaveBack: () => node.setAttribute("data-lit", "false"),
          }),
        );
      }, ref);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduce, near]);

  return (
    <Motion>
      <ol ref={ref} className="relative">
        {/* spine */}
        <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" />
        <span
          ref={lineRef}
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-2 w-px origin-top scale-y-0 bg-accent md:left-[calc(25%+7px)]"
        />
        {items.map((it) => (
          <li key={it.id} className="relative grid grid-cols-12 gap-x-6 pb-14 pl-9 last:pb-0 md:pb-20 md:pl-0">
            <div className="col-span-12 mb-3 font-mono text-xs text-muted md:col-span-3 md:mb-0 md:pr-8 md:pt-1.5 md:text-right">
              <p className="tabular-nums text-fg">{it.period}</p>
              <p className="mt-1 uppercase tracking-[0.14em]">{it.kind}</p>
            </div>
            <span
              data-node
              data-lit={reduce ? "true" : "false"}
              aria-hidden="true"
              className="group absolute left-0 top-1.5 size-[15px] rounded-full border border-line-strong bg-bg transition-colors duration-500 data-[lit=true]:border-accent data-[lit=true]:bg-accent md:left-[25%]"
            />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 md:col-span-8 md:col-start-5"
            >
              <h3 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]">
                {it.title}
              </h3>
              <p className="mt-2 text-muted">
                {it.org}
                {it.place ? ` · ${it.place}` : ""}
              </p>
              {it.meta && (
                <p className="mt-3 inline-block rounded-full border border-line px-3 py-1 font-mono text-xs text-fg">
                  {it.meta}
                </p>
              )}
              {it.points.length > 0 && (
                <ul className="mt-4 max-w-2xl space-y-2">
                  {it.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-pretty leading-relaxed">
                      <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </li>
        ))}
      </ol>
    </Motion>
  );
}
