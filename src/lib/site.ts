import { identity, isPlaceholder } from "@/data/portfolio";

/** Resolves the canonical site URL for metadata, sitemap and OG. */
export function getSiteUrl(): string {
  if (!isPlaceholder(identity.siteUrl)) return identity.siteUrl.replace(/\/$/, "");
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
