type Props = { file: string; similarity?: string; className?: string };

/** Small mono eyebrow above a section heading: `▸ about` */
export function RetrievalLabel({ file, className = "" }: Props) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.72rem] tracking-wide text-muted ${className}`}
    >
      <span className="text-accent-text" aria-hidden="true">
        ▸
      </span>
      <span className="text-fg">{file}</span>
      <span aria-hidden="true" className="ml-1 inline-block h-[3px] w-14 rounded-full bg-accent" />
    </p>
  );
}
