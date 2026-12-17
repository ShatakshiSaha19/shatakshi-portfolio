import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ClientExtras } from "@/components/providers/ClientExtras";
import { SectionObserver } from "@/components/providers/SectionObserver";
import { EmbeddingBackground } from "@/components/three/EmbeddingBackground";
import { identity } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
// metadata-only font: not preloaded, keeps the critical path to the two text faces
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });

const description =
  "Shatakshi Saha — full-stack & AI engineer. Final-year B.Tech CSE at Kalyani Government Engineering College. Builder of DocuMind (a RAG assistant) and InterviewPilot.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${identity.name} — Full-stack & AI Engineer`,
    template: `%s · ${identity.name}`,
  },
  description,
  applicationName: `${identity.name} — Portfolio`,
  authors: [{ name: identity.name }],
  creator: identity.name,
  keywords: [
    "Shatakshi Saha",
    "full-stack developer",
    "AI engineer",
    "RAG",
    "Next.js",
    "React",
    "portfolio",
    "Kalyani Government Engineering College",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `${identity.name} — Full-stack & AI Engineer`,
    description,
    siteName: identity.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${identity.name} — Full-stack & AI Engineer`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
  ],
  colorScheme: "dark light",
};

// Runs before paint: picks the saved theme (or the OS preference) so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[90] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <EmbeddingBackground />
        {children}
        <div className="grain" aria-hidden="true" />
        <ClientExtras />
        <SectionObserver />
      </body>
    </html>
  );
}
