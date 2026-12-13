"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const EmbeddingField = dynamic(() => import("./EmbeddingField"), { ssr: false });

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function canRunWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Background "embedding space". A static gradient always renders; on capable desktops
 * the WebGL particle field is lazy-loaded after the page is idle and fades in on top.
 */
export function EmbeddingBackground() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const nav = navigator as Nav;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
    const lowPower =
      (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData === true;
    if (reduce.matches || small || lowPower || !canRunWebGL()) return;

    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const go = () => setEnabled(true);
    const id = w.requestIdleCallback ? w.requestIdleCallback(go, { timeout: 2500 }) : window.setTimeout(go, 1200);
    const onChange = () => reduce.matches && setEnabled(false);
    reduce.addEventListener("change", onChange);
    return () => {
      reduce.removeEventListener("change", onChange);
      if (!w.requestIdleCallback) clearTimeout(id);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="embedding-static" />
      {enabled && <EmbeddingField />}
    </div>
  );
}
