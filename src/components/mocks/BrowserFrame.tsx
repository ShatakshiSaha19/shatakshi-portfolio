import { Lock } from "lucide-react";
import type { ReactNode } from "react";

/** Minimal browser chrome around screenshots / mock UIs. */
export function BrowserFrame({
  url,
  children,
  className = "",
  aspect,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  /** width / height of the content area; defaults to 16:10 */
  aspect?: number;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_50px_100px_-40px_rgb(0_0_0/0.55)] ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-line bg-surface-2 px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-bg/60 px-3 py-1 font-mono text-[0.62rem] text-muted">
          <Lock size={9} aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="relative overflow-hidden" style={{ aspectRatio: aspect ?? 16 / 10 }}>
        {children}
      </div>
    </div>
  );
}
