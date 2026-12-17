import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex min-h-[100svh] items-center px-5 pb-16 pt-32 md:px-10">
        <div className="mx-auto w-full max-w-[1400px] border-t border-line pt-6">
          <p className="font-mono text-xs text-muted">404</p>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,11vw,9rem)] leading-[0.9] tracking-[-0.03em]">
            Nothing <em className="text-muted">here</em>
            <span className="text-accent-text">.</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-lg text-muted">This page doesn&rsquo;t exist, or it has moved.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-[#0b0b0f] transition-opacity hover:opacity-90"
            >
              <span aria-hidden="true">←</span> Back home
            </Link>
            <Link
              href="/#projects"
              className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 transition-colors hover:border-fg"
            >
              See my projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
