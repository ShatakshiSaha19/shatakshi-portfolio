import type { ReactNode } from "react";
import { RetrievalLabel } from "./RetrievalLabel";

type Props = {
  index: string;
  file: string;
  similarity: string;
  title: ReactNode;
  aside?: ReactNode;
  id?: string;
};

/** Section header styled as a retrieval result: mono label + large display heading. */
export function SectionHeader({ index, file, similarity, title, aside, id }: Props) {
  return (
    <header className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-line pt-6 md:pt-8">
      <div className="col-span-12 flex items-start justify-between gap-4 md:col-span-12">
        <RetrievalLabel file={file} similarity={similarity} />
        <span className="font-mono text-[0.72rem] text-muted tabular-nums" aria-hidden="true">
          [{index}]
        </span>
      </div>
      <h2
        id={id}
        className="col-span-12 font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.02em] text-balance md:col-span-9"
      >
        {title}
      </h2>
      {aside && <div className="col-span-12 self-end text-pretty text-muted md:col-span-3 md:pb-3">{aside}</div>}
    </header>
  );
}
