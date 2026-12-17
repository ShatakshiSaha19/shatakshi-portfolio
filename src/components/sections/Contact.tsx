"use client";

import { ArrowUp, ArrowUpRight, Copy, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { identity } from "@/data/portfolio";
import { scrollToTop } from "@/lib/scroll";
import { toast } from "@/lib/store";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "../ui/Icons";
import { RetrievalLabel } from "../ui/RetrievalLabel";
import { SmartLink } from "../ui/SmartLink";
import { StreamingText } from "../ui/StreamingText";

const socials = [
  { label: "GitHub", href: identity.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: identity.socials.linkedin, Icon: LinkedinIcon },
  { label: "LeetCode", href: identity.socials.leetcode, Icon: LeetcodeIcon },
];

export function Contact() {
  const subject = encodeURIComponent("Hello from your portfolio");
  const mailto = `mailto:${identity.email}?subject=${subject}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(identity.email)}&su=${subject}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      toast("email copied to clipboard");
    } catch {
      toast(`copy failed — ${identity.email}`);
    }
  };

  return (
    <section
      id="contact"
      data-section="contact"
      aria-labelledby="contact-title"
      className="px-5 pb-8 pt-24 md:px-10 md:pt-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="border-t border-line pt-6 md:pt-8">
          <RetrievalLabel file="contact" similarity="1.00" />
        </div>

        <h2
          id="contact-title"
          className="mt-10 font-display text-[clamp(3.6rem,14vw,15rem)] leading-[0.84] tracking-[-0.04em]"
        >
          Let&rsquo;s build
          <br />
          <em className="pl-[8%] text-muted">something</em>
          <span className="text-accent-text">.</span>
        </h2>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-20">
          <div className="col-span-12 lg:col-span-8">
            <StreamingText
              as="p"
              className="mb-4 font-mono text-xs text-muted"
              text="The quickest way to reach me is email."
              speed={26}
            />
            <div className="flex max-w-full items-center gap-4">
              {/* the address itself opens a new email */}
              <a
                href={mailto}
                className="break-all font-display text-[clamp(1.7rem,5.4vw,4.75rem)] leading-none tracking-[-0.02em] underline decoration-line-strong decoration-1 underline-offset-[0.18em] transition-colors hover:decoration-accent-text"
                aria-label={`Email ${identity.email}`}
              >
                {identity.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink md:size-14"
                aria-label={`Copy email address ${identity.email} to clipboard`}
                title="Copy email"
              >
                <Copy size={18} aria-hidden="true" />
              </button>
            </div>
            {/* mailto does nothing on machines without a default mail app, so offer web Gmail too */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 font-mono text-xs text-muted">
              <a href={mailto} className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                <Mail size={13} aria-hidden="true" /> open mail app
              </a>
              <a href={gmail} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                <ArrowUpRight size={13} aria-hidden="true" /> compose in Gmail
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                <Copy size={13} aria-hidden="true" /> copy address
              </button>
            </div>
          </div>

          <ul
            className="col-span-12 self-end border-t border-line lg:col-span-3 lg:col-start-10"
            aria-label="Elsewhere"
          >
            {socials.map(({ label, href, Icon }) => (
              <li key={label} className="border-b border-line">
                <SmartLink
                  href={href}
                  className="flex w-full items-center justify-between py-4 text-lg hover:text-accent-text"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </span>
                </SmartLink>
              </li>
            ))}
            <li className="border-b border-line">
              <a
                href={identity.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between py-4 text-lg hover:text-accent-text"
              >
                <span className="flex items-center gap-3">
                  <FileText size={18} aria-hidden="true" /> Resume
                </span>
                <span className="font-mono text-[0.65rem] text-muted">pdf</span>
              </a>
            </li>
          </ul>
        </div>

        <footer className="mt-28 flex flex-col gap-1 border-t border-line pt-6 md:gap-4 font-mono text-[0.68rem] text-muted md:mt-40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {identity.name}
          </p>
          <Link href="/beyond-code" className="inline-flex min-h-11 items-center self-start hover:text-fg md:self-auto">
            Off the clock → see where I&rsquo;ve been
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 items-center gap-2 self-start hover:text-fg md:self-auto"
          >
            back to top <ArrowUp size={12} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </section>
  );
}
