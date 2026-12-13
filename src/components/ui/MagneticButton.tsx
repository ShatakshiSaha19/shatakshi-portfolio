"use client";

import type { PointerEvent, ReactNode } from "react";

type Common = {
  children: ReactNode;
  className?: string;
  strength?: number;
  variant?: "accent" | "ghost";
  "aria-label"?: string;
};
type AsLink = Common & {
  href: string;
  external?: boolean;
  download?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};
type AsButton = Common & { href?: undefined; onClick?: () => void; type?: "button" | "submit" };

const base =
  "group relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-tight transition-[color,background-color,border-color,transform] duration-300 ease-out";
const variants = {
  accent: "bg-accent text-accent-ink hover:bg-fg hover:text-bg",
  ghost: "border border-line-strong text-fg hover:border-fg",
};

const canMagnet = () =>
  matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A button/link that leans toward the pointer. Inert on touch and with reduced motion. */
export function MagneticButton(props: AsLink | AsButton) {
  const { children, className = "", strength = 0.28, variant = "accent" } = props;

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !canMagnet()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };
  const cls = `${base} ${variants[variant]} ${className}`;

  if (props.href !== undefined) {
    const { href, external, download, onClick } = props;
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={props["aria-label"]}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
        className={cls}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      aria-label={props["aria-label"]}
      className={cls}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </button>
  );
}
