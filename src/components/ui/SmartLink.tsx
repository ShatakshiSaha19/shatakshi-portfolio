import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { isPlaceholder } from "@/data/portfolio";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
  "aria-label"?: string;
};

/** External link that degrades to a disabled "soon" chip while its URL is still a [PLACEHOLDER]. */
export function SmartLink({ href, children, className = "", icon = true, ...rest }: Props) {
  if (isPlaceholder(href)) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={`inline-flex items-center gap-1.5 opacity-55 ${className}`}
      >
        {children}
        <span className="rounded-full border border-line px-1.5 py-px font-mono text-[0.6rem] uppercase tracking-wider">
          soon
        </span>
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center gap-1.5 ${className}`}
      aria-label={rest["aria-label"]}
    >
      {children}
      {icon && (
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
