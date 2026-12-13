"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, ShieldCheck, Upload } from "lucide-react";

const fade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

const chunks = [
  { src: "contract.pdf · p.4", score: 0.91 },
  { src: "contract.pdf · p.12", score: 0.87 },
  { src: "handbook.pdf · p.31", score: 0.82 },
  { src: "contract.pdf · p.5", score: 0.79 },
];

/**
 * A stylised DocuMind UI drawn in code (placeholder until real screenshots are added).
 * `step` follows the story: 0 problem · 1 built · 2 tech · 3 links.
 * Fixed dark palette — it represents the product, not the site theme.
 */
export function DocuMindMock({ step }: { step: number }) {
  return (
    <div className="absolute inset-0 flex bg-[#0f1013] text-[#e9e6df]" aria-hidden="true">
      {/* sidebar */}
      <div className="hidden w-[26%] flex-col gap-2 border-r border-white/10 p-3 sm:flex">
        <div className="mb-2 flex items-center gap-2 text-[0.62rem] font-semibold tracking-tight">
          <span className="size-3.5 rounded bg-[#c6ff3d]" /> DocuMind
        </div>
        {["contract.pdf", "handbook.pdf", "q3-report.pdf"].map((f, i) => (
          <div
            key={f}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[0.55rem] ${
              step >= 1 || i === 0 ? "text-[#e9e6df]" : "text-[#9a978f]"
            } ${i === 0 && step >= 1 ? "bg-white/10" : ""}`}
          >
            <FileText size={10} /> {f}
          </div>
        ))}
        <div className="mt-auto flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5 text-[0.52rem]">
          <span className="size-4 rounded-full bg-gradient-to-br from-[#c6ff3d] to-[#3b5000]" />
          <span className="flex-1">shatakshi</span>
          <AnimatePresence>
            {step >= 3 && (
              <motion.span {...fade} className="rounded bg-[#c6ff3d] px-1 font-mono text-[0.45rem] text-black">
                admin
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* main */}
      <div className="relative flex flex-1 flex-col p-3 sm:p-4">
        <AnimatePresence mode="wait">
          {step === 0 ? (
            <motion.div key="problem" {...fade} className="flex h-full flex-col">
              <div className="mb-2 flex items-center justify-between rounded-md border border-white/10 px-2 py-1.5 font-mono text-[0.55rem] text-white/75">
                <span>ctrl+f &nbsp;&ldquo;how long is notice?&rdquo;</span>
                <span className="text-[#ff6b6b]">0 matches</span>
              </div>
              <div className="flex-1 space-y-1.5 overflow-hidden rounded-md bg-white/[0.03] p-3">
                {Array.from({ length: 22 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 rounded-full bg-white/10"
                    style={{ width: `${58 + ((i * 37) % 40)}%` }}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-center gap-2 rounded-md border border-dashed border-white/20 py-2 text-[0.55rem] text-white/75">
                <Upload size={10} /> drop a PDF to start a conversation
              </div>
            </motion.div>
          ) : (
            <motion.div key="chat" {...fade} className="flex h-full flex-col gap-2.5">
              <div className="ml-auto max-w-[75%] rounded-lg rounded-br-sm bg-white/10 px-2.5 py-1.5 text-[0.6rem]">
                What&rsquo;s the notice period if I resign?
              </div>
              <div className="max-w-[88%] space-y-1.5 text-[0.6rem] leading-relaxed">
                <p>
                  The notice period is <b className="text-[#c6ff3d]">60 days</b> after confirmation, reduced to 30 days
                  during probation. It can be bought out by mutual agreement.
                </p>
                <div className="flex flex-wrap gap-1">
                  {["p.4", "p.12"].map((p) => (
                    <span
                      key={p}
                      className="rounded border border-[#c6ff3d]/40 px-1 font-mono text-[0.48rem] text-[#c6ff3d]"
                    >
                      contract.pdf {p}
                    </span>
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {step >= 2 && (
                  <motion.div
                    {...fade}
                    className="mt-auto rounded-lg border border-white/10 bg-black/40 p-2 font-mono text-[0.5rem]"
                  >
                    <div className="mb-1.5 flex justify-between text-white/70">
                      <span>pgvector · cosine · top_k=4</span>
                      <span>gemini · 38ms</span>
                    </div>
                    {chunks.map((c, i) => (
                      <motion.div
                        key={c.src}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i }}
                        className="flex items-center gap-2 py-0.5"
                      >
                        <span className="w-[42%] truncate text-white/70">{c.src}</span>
                        <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                          <span className="block h-full bg-[#c6ff3d]" style={{ width: `${c.score * 100}%` }} />
                        </span>
                        <span className="tabular-nums">{c.score.toFixed(2)}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className={`flex items-center gap-2 rounded-lg border border-white/15 px-2.5 py-1.5 text-[0.55rem] text-white/70 ${step >= 2 ? "" : "mt-auto"}`}
              >
                <span className="flex-1">Ask anything about your documents…</span>
                {step >= 3 && (
                  <span className="flex items-center gap-1 text-[#c6ff3d]">
                    <ShieldCheck size={10} /> RBAC
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
