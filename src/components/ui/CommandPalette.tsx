"use client";

import { Command } from "cmdk";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  certifications,
  featuredProjects,
  identity,
  isPlaceholder,
  minorProjects,
  sections,
  skillGroups,
} from "@/data/portfolio";
import { trips } from "@/data/travels";
import { scrollToId } from "@/lib/scroll";
import { paletteOpen, toast, useStore } from "@/lib/store";
import { toggleTheme } from "./ThemeToggle";

type Item = {
  value: string;
  label: string;
  hint: string;
  keywords?: string[];
  run: () => void;
};

// set by the component so module-level actions can use the App Router
let navigate: (href: string) => void = (href) => location.assign(href);

/** Scroll to a home-page anchor; from another route, navigate to /#id instead. */
const go = (id: string, after?: () => void) => () => {
  // let the dialog close and Lenis restart before scrolling
  setTimeout(() => {
    if (!document.getElementById(id)) return navigate(id === "top" ? "/" : `/#${id}`);
    scrollToId(id);
    after?.();
  }, 60);
};
const to = (href: string) => () => navigate(href);

function buildGroups(): { heading: string; items: Item[] }[] {
  const expand = (id: string) => () => window.dispatchEvent(new CustomEvent("expand-project", { detail: id }));
  return [
    {
      heading: "Sections",
      items: [
        { value: "section-top", label: "Top / Hero", hint: "index", run: go("top") },
        ...sections.map((s) => ({
          value: `section-${s.id}`,
          label: s.label === "Certs" ? "Certifications" : s.label === "More" ? "More projects" : s.label,
          hint: s.file,
          keywords: [s.id, s.file],
          run: go(s.id),
        })),
      ],
    },
    {
      heading: "Projects",
      items: [
        ...featuredProjects.map((p) => ({
          value: `project-${p.id}`,
          label: p.title,
          hint: "featured",
          keywords: [p.tagline, ...p.stack],
          run: go(`project-${p.id}`),
        })),
        ...minorProjects.map((p) => ({
          value: `project-${p.id}`,
          label: p.title,
          hint: p.kind,
          keywords: [p.summary, ...p.stack],
          run: go(`project-${p.id}`, expand(p.id)),
        })),
      ],
    },
    {
      heading: "Skills",
      items: skillGroups.flatMap((g) =>
        g.skills.map((s) => ({
          value: `skill-${g.id}-${s}`,
          label: s,
          hint: g.label.toLowerCase(),
          keywords: [g.label],
          run: go(`skills-${g.id}`),
        })),
      ),
    },
    {
      heading: "Certifications",
      items: certifications.map((c) => ({
        value: `cert-${c.id}`,
        label: c.title,
        hint: c.issuer.split(" (")[0],
        keywords: [c.issuer, c.credentialId ?? ""],
        run: go(`cert-${c.id}`),
      })),
    },
    {
      heading: "Personal",
      items: [
        {
          value: "personal-beyond-code",
          label: "Beyond Code: travels",
          hint: "life/travels.md",
          keywords: ["travel", "trips", "personal", "photos", "off the clock"],
          run: to("/beyond-code"),
        },
        ...trips.map((t) => ({
          value: `trip-${t.slug}`,
          label: `${t.title} · ${t.location}`,
          hint: `trips/${t.slug}.md`,
          keywords: ["travel", "trip", t.date],
          run: to(`/beyond-code/${t.slug}`),
        })),
      ],
    },
    {
      heading: "Actions",
      items: [
        {
          value: "action-email",
          label: "Copy email address",
          hint: identity.email,
          keywords: ["contact", "mail", "hire"],
          run: () => {
            navigator.clipboard?.writeText(identity.email).then(
              () => toast("email copied to clipboard"),
              () => toast(identity.email),
            );
          },
        },
        {
          value: "action-resume",
          label: "Download resume",
          hint: "pdf",
          keywords: ["cv"],
          run: () => window.open(identity.resume, "_blank", "noopener"),
        },
        { value: "action-theme", label: "Toggle light / dark theme", hint: "theme", run: toggleTheme },
        ...(
          [
            ["GitHub", identity.socials.github],
            ["LinkedIn", identity.socials.linkedin],
            ["LeetCode", identity.socials.leetcode],
          ] as const
        )
          .filter(([, href]) => !isPlaceholder(href))
          .map(([label, href]) => ({
            value: `action-${label}`,
            label: `Open ${label}`,
            hint: "external",
            run: () => window.open(href, "_blank", "noopener"),
          })),
      ],
    },
  ];
}

/** ⌘K / Ctrl+K palette — fuzzy, fully client-side. Native <dialog> gives focus trapping + Esc. */
export function CommandPalette() {
  const open = useStore(paletteOpen, false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [groups] = useState(buildGroups);
  const router = useRouter();
  useEffect(() => {
    navigate = (href) => router.push(href);
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        paletteOpen.set(!paletteOpen.get());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      setQuery("");
      d.showModal();
      requestAnimationFrame(() => d.querySelector<HTMLInputElement>("[cmdk-input]")?.focus());
    } else if (!open && d.open) d.close();
  }, [open]);

  const close = () => paletteOpen.set(false);

  return (
    <dialog
      ref={dialog}
      aria-label="Search the portfolio"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-0 mx-auto mt-[12vh] w-[min(640px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-2xl border border-line-strong bg-surface p-0 text-fg shadow-[0_40px_120px_-20px_rgb(0_0_0/0.6)] backdrop:bg-black/50"
    >
      {open && (
        <Command label="Search the portfolio" loop>
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Search size={16} aria-hidden="true" className="shrink-0 text-muted" />
            <span className="font-mono text-xs text-accent-text" aria-hidden="true">
              query&gt;
            </span>
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="projects, skills, certifications…"
              className="h-14 w-full bg-transparent font-mono text-sm text-fg outline-none placeholder:text-muted"
            />
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-muted sm:block">
              esc
            </kbd>
          </div>
          <Command.List data-lenis-prevent className="max-h-[min(420px,55vh)] overflow-y-auto overscroll-contain p-2">
            <Command.Empty className="px-3 py-10 text-center font-mono text-xs text-muted">
              0 chunks retrieved for &ldquo;{query}&rdquo; — try &ldquo;rag&rdquo; or &ldquo;react&rdquo;.
            </Command.Empty>
            {groups.map((g) => (
              <Command.Group key={g.heading} heading={g.heading}>
                {g.items.map((it) => (
                  <Row
                    key={it.value}
                    value={it.value}
                    keywords={[it.label, ...(it.keywords ?? [])]}
                    onSelect={() => {
                      close();
                      it.run();
                    }}
                    hint={it.hint}
                  >
                    {it.label}
                  </Row>
                ))}
              </Command.Group>
            ))}
          </Command.List>
          <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.65rem] text-muted">
            <span className="flex items-center gap-3">
              <span>↑↓ navigate</span>
              <span className="flex items-center gap-1">
                <CornerDownLeft size={11} aria-hidden="true" /> open
              </span>
            </span>
            <span className="hidden sm:inline">client-side index · 0 network calls</span>
          </div>
        </Command>
      )}
    </dialog>
  );
}

function Row({
  children,
  hint,
  value,
  keywords,
  onSelect,
}: {
  children: ReactNode;
  hint: string;
  value: string;
  keywords: string[];
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm"
    >
      <span className="flex min-w-0 items-center gap-2">
        <ArrowRight size={13} aria-hidden="true" className="cmdk-arrow shrink-0 opacity-0 transition-opacity" />
        <span className="truncate">{children}</span>
      </span>
      <span className="shrink-0 truncate font-mono text-[0.65rem] text-muted">{hint}</span>
    </Command.Item>
  );
}
