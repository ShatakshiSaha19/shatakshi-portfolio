"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";

type Mode = "default" | "hover" | "view";
const INTERACTIVE = "a, button, [role='button'], input, select, textarea, summary, label, [data-cursor]";

/** Desktop-only cursor: a dot that grows into a ring over interactive elements, "view" over projects. */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 520, damping: 40, mass: 0.5 };
  const rx = useSpring(x, spring);
  const ry = useSpring(y, spring);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!t) return setMode("default");
      setMode(t.getAttribute("data-cursor") === "view" ? "view" : "hover");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  const size = mode === "view" ? 76 : mode === "hover" ? 40 : 8;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          backgroundColor: mode === "default" ? "var(--accent)" : mode === "view" ? "var(--accent)" : "rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      >
        <span
          className="absolute inset-0 rounded-full border-accent-text"
          style={{ borderWidth: mode === "hover" ? 1.5 : 0, borderStyle: "solid" }}
        />
        <motion.span
          className="font-mono text-[0.7rem] font-medium uppercase tracking-widest text-accent-ink"
          animate={{ opacity: mode === "view" ? 1 : 0, scale: mode === "view" ? 1 : 0.6 }}
        >
          view
        </motion.span>
      </motion.div>
    </div>
  );
}
