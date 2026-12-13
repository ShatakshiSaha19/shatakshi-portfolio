"use client";

import { useEffect, useMemo, useRef, useState, type ElementType } from "react";
import { useReducedMotion } from "@/hooks/useMedia";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Average ms per token. */
  speed?: number;
  /** Controlled start. If undefined, starts when scrolled into view. */
  start?: boolean;
  /** Show the blinking cursor while streaming (and after, if `keepCursor`). */
  cursor?: boolean;
  keepCursor?: boolean;
  delay?: number;
  onDone?: () => void;
};

/**
 * Splits text into LLM-ish sub-word chunks (up to 5 chars) with *trailing* whitespace,
 * so a token can never straddle a line break (which would break the clip-path wipe).
 */
function tokenize(text: string) {
  return text.match(/\S{1,5}\s*/g) ?? [text];
}

/**
 * Token-by-token reveal — the site's signature motion.
 * Every token is rendered from the start (invisible), so the layout never shifts.
 * Screen readers get the full text once; the animated copy is aria-hidden.
 */
export function StreamingText({
  text,
  as: Tag = "span",
  className,
  speed = 38,
  start,
  cursor = true,
  keepCursor = false,
  delay = 0,
  onDone,
}: Props) {
  const tokens = useMemo(() => tokenize(text), [text]);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const shouldRun = start ?? inView;

  useEffect(() => {
    if (start !== undefined || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [start]);

  useEffect(() => {
    if (!shouldRun) {
      setCount(0);
      return;
    }
    if (reduce) {
      setCount(tokens.length);
      doneRef.current?.();
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      i += 1;
      setCount(i);
      if (i >= tokens.length) {
        doneRef.current?.();
        return;
      }
      // jitter + a beat after punctuation feels like a real stream
      const tok = tokens[i - 1];
      const pause = /[.,—:;?!]$/.test(tok) ? speed * 3 : 0;
      t = setTimeout(step, speed * (0.45 + Math.random() * 1.1) + pause);
    };
    t = setTimeout(step, delay);
    return () => clearTimeout(t);
  }, [shouldRun, reduce, tokens, speed, delay]);

  const streaming = shouldRun && count < tokens.length;
  const showCursor = cursor && shouldRun && (streaming || keepCursor);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((tok, i) => {
          const word = tok.trimEnd();
          const space = tok.slice(word.length);
          return (
            <span key={i} className="stream-token" data-on={i < count}>
              {word}
              {showCursor && i === Math.max(count - 1, 0) && <span className="caret ml-[0.12em] -mr-[0.67em]" />}
              {space}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
