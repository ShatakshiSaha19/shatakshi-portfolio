type Props = { file: string; similarity: string; className?: string };

/** `▸ retrieved: projects.md · similarity 0.97` */
export function RetrievalLabel({ file, similarity, className = "" }: Props) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.72rem] tracking-wide text-muted ${className}`}
    >
      <span className="text-accent-text" aria-hidden="true">
        ▸
      </span>
      <span>
        retrieved: <span className="text-fg">{file}</span>
      </span>
      <span aria-hidden="true" className="text-line-strong">
        ·
      </span>
      <span>
        similarity <span className="tabular-nums text-fg">{similarity}</span>
      </span>
      <span aria-hidden="true" className="ml-1 inline-block h-[3px] w-14 overflow-hidden rounded-full bg-line">
        <span className="block h-full bg-accent" style={{ width: `${Math.round(parseFloat(similarity) * 100)}%` }} />
      </span>
    </p>
  );
}
