"use client";

import { AnimatePresence, motion } from "framer-motion";

const fade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};
const GREEN = "#15803d";

/**
 * Coded stand-in for InterviewIQ.AI screens (light UI, black + green accents),
 * shown only when /public/projects/interviewiq-*.png are missing.
 */
export function InterviewIQMock({ step }: { step: number }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#fafaf9] text-[#0a0a0a]" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-2 text-[0.58rem]">
        <span className="font-semibold">
          InterviewIQ<span style={{ color: GREEN }}>.AI</span>
        </span>
        <span className="flex items-center gap-3 text-black/70">
          <span>History</span>
          <span className="rounded-full border border-black/15 px-2 py-0.5 font-mono">⚡ 12 credits</span>
        </span>
      </div>

      <div className="relative flex flex-1 items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="landing" {...fade} className="text-center">
              <span
                className="rounded-full px-2 py-0.5 text-[0.5rem] font-medium"
                style={{ background: "#dcfce7", color: GREEN }}
              >
                AI-powered smart interview platform
              </span>
              <p className="mt-3 text-[clamp(0.9rem,2.4vw,1.6rem)] font-bold leading-tight tracking-tight">
                Practice Interviews with
                <br />
                <span style={{ color: GREEN }}>AI Intelligence</span>
              </p>
              <div className="mt-3 flex justify-center gap-2 text-[0.55rem]">
                <span className="rounded-full bg-black px-3 py-1 text-white">Start interview</span>
                <span className="rounded-full border border-black/20 px-3 py-1">How it works</span>
              </div>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="interview" {...fade} className="w-full max-w-[86%] space-y-2 text-[0.58rem]">
              <div className="flex justify-between font-mono text-[0.5rem] text-black/65">
                <span>Frontend Engineer · Q3 / 8</span>
                <span style={{ color: GREEN }}>difficulty ↑ medium → hard</span>
              </div>
              <div className="rounded-lg border border-black/10 bg-white p-2.5 shadow-sm">
                <b>Q.</b> You mentioned memoising the list. When would <i>useMemo</i> make this slower, not faster?
              </div>
              <div className="rounded-lg bg-black/[0.04] p-2.5 text-black/70">
                When the computation is cheaper than the dependency comparison and allocation…
              </div>
              <div className="rounded-lg border-l-2 p-2 text-black/70" style={{ borderColor: GREEN }}>
                <b className="text-black">Follow-up:</b> how would you measure it?
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="eval" {...fade} className="grid w-full max-w-[86%] grid-cols-3 gap-2 text-[0.55rem]">
              {[
                ["Technical", 84],
                ["Communication", 78],
                ["Confidence", 71],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-black/10 bg-white p-2.5">
                  <div className="text-black/65">{k}</div>
                  <div className="mt-1 text-lg font-bold">{v}</div>
                  <div className="mt-1 h-1 rounded-full bg-black/10">
                    <div className="h-full rounded-full" style={{ width: `${v}%`, background: GREEN }} />
                  </div>
                </div>
              ))}
              <div className="col-span-3 rounded-lg bg-black p-2.5 text-white/80">
                <b className="text-white">Feedback:</b> strong reasoning on rendering costs; quantify impact with
                profiler numbers.
              </div>
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div key="history" {...fade} className="w-full max-w-[86%] space-y-1.5 text-[0.55rem]">
              <div className="mb-1 font-semibold">Interview history</div>
              {[
                ["Frontend Engineer", "Dec 08", 81],
                ["Node.js Backend", "Dec 02", 74],
                ["Data Analyst", "Nov 27", 69],
              ].map(([r, d, s]) => (
                <div
                  key={r}
                  className="flex items-center justify-between rounded-lg border border-black/10 bg-white px-2.5 py-2"
                >
                  <span>{r}</span>
                  <span className="font-mono text-black/65">{d}</span>
                  <span className="font-bold" style={{ color: GREEN }}>
                    {s}%
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-lg bg-black px-2.5 py-2 text-white">
                <span>Buy 20 credits</span>
                <span className="font-mono text-[0.5rem]">Razorpay →</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
