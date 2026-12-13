"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { identity, sections } from "@/data/portfolio";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { activeSection, paletteOpen, useStore } from "@/lib/store";
import { ThemeToggle } from "../ui/ThemeToggle";

type NavItem = { id: string; label: string; file: string; href?: string };

// Home sections first; "Beyond Code" is a separate route and always comes last.
const NAV: NavItem[] = [
  ...sections.filter((s) => s.id !== "more").map((s) => ({ id: s.id, label: s.label, file: s.file })),
  { id: "beyond-code", label: "Beyond Code", file: "life/travels.md", href: "/beyond-code" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const active = useStore(activeSection, "hero");
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const focusedInside = navRef.current?.contains(document.activeElement);
      if (y < 120 || focusedInside) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  /** Section links scroll in place on the home page and navigate to /#id elsewhere. */
  const hrefFor = (s: NavItem) => s.href ?? (isHome ? `#${s.id}` : `/#${s.id}`);
  const onNav = (s: NavItem) => (e: React.MouseEvent) => {
    setMenu(false);
    if (s.href || !isHome) return;
    e.preventDefault();
    scrollToId(s.id);
  };
  const isActive = (s: NavItem) =>
    s.href
      ? pathname.startsWith(s.href)
      : isHome && (active === s.id || (s.id === "work" && active === "more"));

  return (
    <header
      ref={navRef}
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-3 z-50 px-3 transition-transform duration-500 ease-out-expo md:top-5 ${
        hidden && !menu ? "-translate-y-[120px]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-2 rounded-full border border-line bg-bg/70 py-2 pl-2 pr-2 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/55"
      >
        <Link
          href="/"
          onClick={(e) => {
            setMenu(false);
            if (!isHome) return;
            e.preventDefault();
            scrollToTop();
          }}
          className="flex h-10 items-center gap-2.5 rounded-full pl-1 pr-3"
          aria-label={`${identity.name} — back to top`}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-fg font-display text-lg italic leading-none text-bg">
            {identity.monogram}
          </span>
          <span className="hidden font-mono text-xs text-muted xl:inline">shatakshi.kb</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((s) => {
            const on = isActive(s);
            return (
              <li key={s.id} className={s.href ? "ml-1 border-l border-line pl-1" : ""}>
                <Link
                  href={hrefFor(s)}
                  onClick={onNav(s)}
                  aria-current={on ? (s.href ? "page" : "location") : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-300 xl:px-3.5 ${
                    on ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {s.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => paletteOpen.set(true)}
            className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
            aria-label="Search the portfolio"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Search size={14} aria-hidden="true" />
            <span className="hidden md:inline">query</span>
            <kbd className="rounded bg-surface-2 px-1.5 py-0.5 text-[0.65rem] text-fg">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            onClick={() => paletteOpen.set(true)}
            className="inline-flex size-10 items-center justify-center rounded-full text-fg hover:bg-surface-2 sm:hidden"
            aria-label="Search the portfolio"
          >
            <Search size={17} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <a
            href={identity.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center rounded-full bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-fg hover:text-bg md:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            className="inline-flex size-10 items-center justify-center rounded-full text-fg hover:bg-surface-2 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menu && (
        <div
          id="mobile-menu"
          className="menu-in mx-auto mt-2 max-w-[1100px] overflow-hidden rounded-3xl border border-line bg-bg/95 p-3 backdrop-blur-xl lg:hidden"
        >
          <ul>
            {NAV.map((s, i) => (
              <li key={s.id} className="border-b border-line last:border-none">
                <Link
                  href={hrefFor(s)}
                  onClick={onNav(s)}
                  aria-current={isActive(s) ? (s.href ? "page" : "location") : undefined}
                  className="flex items-baseline justify-between px-3 py-3.5"
                >
                  <span className="font-display text-3xl">{s.label === "Certs" ? "Certifications" : s.label}</span>
                  <span className="font-mono text-[0.65rem] text-muted">
                    0{i + 1} · {s.file}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={identity.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex h-12 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-ink"
          >
            Download resume
          </a>
        </div>
      )}
    </header>
  );
}
