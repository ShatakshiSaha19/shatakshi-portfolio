"use client";

import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroQueries, identity } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useMedia";
import { scrollToId } from "@/lib/scroll";
import { paletteOpen } from "@/lib/store";
import { MagneticButton } from "../ui/MagneticButton";
import { StreamingText } from "../ui/StreamingText";

type Phase = "idle" | "typing" | "thinking" | "answering" | "holding" | "clearing";

const latency = (i: number) => 96 + ((i * 53) % 90);

export function Hero() {
  const reduce = useReducedMotion();
  const [qi, setQi] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const doneRef = useRef<(() => void) | null>(null);
  const pausedRef = useRef(false);
  const rootRef = useRef<HTMLElement>(null);

  // pause the loop when the hero is off-screen or the tab is hidden
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let visible = true;
    const sync = () => (pausedRef.current = !visible || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (reduce) {
      setQi(0);
      setTyped(heroQueries[0].q);
      setPhase("holding");
      return;
    }
    let cancelled = false;
    const sleep = async (ms: number) => {
      await new Promise((r) => setTimeout(r, ms));
      while (pausedRef.current && !cancelled) await new Promise((r) => setTimeout(r, 250));
    };
    (async () => {
      await sleep(1100);
      let i = 0;
      while (!cancelled) {
        const { q } = heroQueries[i];
        setQi(i);
        setPhase("typing");
        for (let c = 1; c <= q.length; c++) {
          if (cancelled) return;
          setTyped(q.slice(0, c));
          await sleep(42 + Math.random() * 60);
        }
        await sleep(380);
        if (cancelled) return;
        setPhase("thinking");
        await sleep(650);
        if (cancelled) return;
        await new Promise<void>((res) => {
          doneRef.current = res;
          setPhase("answering");
        });
        if (cancelled) return;
        setPhase("holding");
        await sleep(3400);
        if (cancelled) return;
        setPhase("clearing");
        for (let c = q.length; c >= 0; c -= 2) {
          if (cancelled) return;
          setTyped(q.slice(0, c));
          await sleep(12);
        }
        await sleep(250);
        i = (i + 1) % heroQueries.length;
      }
    })();
    return () => {
      cancelled = true;
      doneRef.current?.();
    };
  }, [reduce]);

  const current = heroQueries[qi];
  const answerVisible = phase === "answering" || phase === "holding";

  return (
    <section
      ref={rootRef}
      id="top"
      data-section="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-28 md:px-10 md:pb-10 md:pt-32"
    >
      {/* index metadata row */}
      <div className="mx-auto flex w-full max-w-[1400px] items-start justify-between gap-6 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
        <p>
          <span className="text-accent-text">●</span> index: shatakshi-saha.kb
        </p>
        <p className="hidden text-right sm:block">
          7 documents · 1,400 vectors
          <br />
          dim 768 · cosine
        </p>
      </div>

      <div className="mx-auto w-full max-w-[980px] py-10 md:py-14">
        <h1
          id="hero-title"
          className="font-display text-[clamp(3.6rem,15vw,9.5rem)] md:text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.86] tracking-[-0.03em]"
        >
          <span className="block">Shatakshi</span>
          <span className="block pl-[12%] italic text-muted md:pl-[22%]">
            <span className="hl">
            Saha</span>
            <span className="not-italic text-accent-text">.</span>
          </span>
        </h1>

        {/* query bar */}
        <div className="mt-10 md:mt-14">
          <button
            type="button"
            onClick={() => paletteOpen.set(true)}
            aria-label="Search the portfolio — open the command palette"
            aria-keyshortcuts="Meta+K Control+K"
            className="group flex w-full items-center gap-3 rounded-2xl border border-line-strong bg-surface/70 px-4 py-4 text-left backdrop-blur-md transition-colors hover:border-fg md:gap-4 md:px-6 md:py-5"
          >
            <Search size={20} aria-hidden="true" className="shrink-0 text-muted" />
            <span className="min-w-0 flex-1 truncate font-mono text-[0.95rem] text-fg md:text-xl" aria-hidden="true">
              {typed}
              <span className={`caret ml-0.5 ${phase === "typing" || phase === "idle" ? "" : "invisible"}`} />
            </span>
            <kbd className="hidden shrink-0 rounded-md border border-line px-2 py-1 font-mono text-[0.68rem] text-muted transition-colors group-hover:text-fg sm:block">
              ⌘K
            </kbd>
          </button>

          {/* status + streamed answer */}
          <div className="mt-5 px-1 md:px-2" aria-hidden="true">
            <p className="min-h-10 font-mono md:min-h-5 text-[0.7rem] text-muted">
              {phase === "thinking" && (
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block size-1.5 animate-pulse rounded-full bg-accent" />
                  embedding query · searching 1,400 vectors…
                </span>
              )}
              {answerVisible && (
                <span>
                  <span className="text-accent-text">▸</span> retrieved {current.sources.length + 2} chunks from{" "}
                  <span className="text-fg">{current.sources.join(", ")}</span> · {latency(qi)}ms
                </span>
              )}
            </p>
            {/* every answer stacked in one cell → height = longest answer, so nothing shifts */}
            <div className="mt-3 grid text-[1.05rem] leading-relaxed text-fg md:text-[1.35rem] md:leading-[1.55]">
              {heroQueries.map((h, i) => (
                <div
                  key={h.q}
                  className={`[grid-area:1/1] transition-opacity duration-300 ${
                    i === qi && (answerVisible || phase === "clearing") ? "" : "invisible"
                  } ${phase === "clearing" ? "opacity-0" : "opacity-100"}`}
                >
                  {i === qi ? (
                    <StreamingText
                      key={qi}
                      text={h.a}
                      start={answerVisible || phase === "clearing"}
                      speed={34}
                      keepCursor
                      onDone={() => {
                        doneRef.current?.();
                        doneRef.current = null;
                      }}
                    />
                  ) : (
                    <span>{h.a}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* screen readers get the Q&A as plain content */}
          <dl className="sr-only">
            {heroQueries.map((h) => (
              <div key={h.q}>
                <dt>{h.q}</dt>
                <dd>{h.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-md font-mono text-xs leading-relaxed text-muted">{identity.tagline}</p>
        <div className="flex flex-wrap gap-3">
          <MagneticButton
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("work");
            }}
          >
            View work
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href={identity.resume} variant="ghost" download>
            Download resume
            <ArrowDown size={16} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
