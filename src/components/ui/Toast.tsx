"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { toastMessage, useStore } from "@/lib/store";
import { Motion } from "../providers/Motion";

export function Toast() {
  const msg = useStore(toastMessage, null);
  return (
    <Motion>
      <div
        aria-live="polite"
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
      >
        <AnimatePresence>
          {msg && (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2.5 font-mono text-xs text-fg shadow-2xl"
            >
              <span className="flex size-4 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              </span>
              {msg.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Motion>
  );
}
