# The Retrieval Portfolio — Shatakshi Saha

A portfolio that behaves like a knowledge base you query. Every section is a document that gets "retrieved".

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Lenis · react-three-fiber · cmdk

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All text lives in **`src/data/portfolio.ts`**. Components only read from it.
A value written as `"[SOMETHING]"` is a placeholder. Any link still set to a placeholder renders as a greyed-out **"soon"** chip, so nothing breaks while you fill them in.

### Placeholders to fill (all in `src/data/portfolio.ts`)

| Placeholder | Where | Notes |
|---|---|---|
| `[SITE_URL]` | `identity.siteUrl` | Your final URL, e.g. `https://shatakshi.vercel.app`. Used by metadata, the OG image, the sitemap and robots. On Vercel it falls back to the production domain automatically. |
| `[LINKEDIN_URL]` | `identity.socials.linkedin` | |
| `[LEETCODE_URL]` | `identity.socials.leetcode` | |
| `[GITHUB_URL]` | `identity.socials.github` | **Pre-filled** as `https://github.com/ShatakshiSaha19`. Verify it. |
| `[AUTOML_LIVE_URL]` | `minorProjects → automl` | Streamlit Cloud URL |
| `[AUTOML_REPO_URL]` | `minorProjects → automl` | |
| `[ZEPHYR_LIVE_URL]` | `minorProjects → zephyr` | |
| `[FRAUD_REPO_URL]` | `minorProjects → fraud` | |
| `[SPAM_REPO_URL]` | `minorProjects → spam` | |
| `[PHOTO]` | `identity.photo` | Just drop the file in (see below) |

### Images (drop them in; the site picks them up on the next build)

Missing images fall back to coded placeholders: a mock UI, a generated tile or a certificate-style card. The site never shows a broken image.

| File | Recommended size | Used for |
|---|---|---|
| `public/me.jpg` | 1200 × 1500 (4:5), < 300 KB | About photo |
| `public/projects/interviewiq-1.png` | 1600 × 1000 (16:10) | InterviewIQ: landing page |
| `public/projects/interviewiq-2.png` | 1600 × 1000 | InterviewIQ: interview screen. **Also add it to `screenshots` in `portfolio.ts`** |
| `public/projects/interviewiq-3.png` | 1600 × 1000 | InterviewIQ: evaluation / history. **Add it to `screenshots`** |
| `public/projects/documind-1.png`, `-2.png` | 1600 × 1000 | DocuMind. **Add them to `screenshots`** to replace the coded mock chat UI |
| `public/projects/automl.png` | 960 × 600 (16:10) | Hover preview, AutoML |
| `public/projects/zephyr.png` | 960 × 600 | Hover preview, Zephyr'26 |
| `public/projects/fraud.png` | 960 × 600 | Hover preview, Fraud detection |
| `public/projects/spam.png` | 960 × 600 | Hover preview, Spam SMS |
| `public/certs/coursera-supervised-ml.png` | 2000 × 1414 (A4 landscape) | Certificate modal |
| `public/certs/ibm-skillsbuild-ai-agent.png` | 2000 × 1414 | Certificate modal |
| `public/resume.pdf` | n/a | **Replace** the placeholder PDF |

Featured screenshots rotate as the story steps advance: step 1 shows image 1, step 2 shows image 2, and so on.

### Adding a certification

Append an object to `certifications` in `portfolio.ts` (title, issuer, date, optional `credentialId` / `verifyUrl`, image path). The layout, ⌘K search and modal all update automatically.

## Beyond Code (travel page)

A secondary, personal page at `/beyond-code`, with one page per trip at `/beyond-code/<slug>`. It's linked last in the navbar, from the footer, and from ⌘K under **Personal**.

**Add or fill in a trip**

1. Put your original photos for the trip in any folder. Name the one you want as the cover `cover.jpg` (or anything starting with `cover`).
2. Resize them into the site:
   ```bash
   npm run photos -- "C:\path\to\originals" trip-1
   ```
   This writes `public/travels/trip-1/cover.jpg`, `1.jpg`, `2.jpg` … at a max of 1600px on the long side and JPEG quality 80. It also applies EXIF rotation and strips metadata, including **GPS location**. Typical output is 150–400 KB per photo.
3. In `src/data/travels.ts`, fill in `title`, `location`, `date`, `story` (2–4 lines) and `sortDate` (`"YYYY-MM"`, used to order the timeline strip). Make the `photos` list match the files, with a real `alt` for each; the script prints a ready-to-paste list.
4. To add a 4th+ trip, copy a block in `travels.ts` and pick a new slug (lowercase, dashes). The page, timeline, sitemap and ⌘K update automatically.

Until a photo exists, the page shows a gradient tile with the place name. Blur previews for real photos are generated at build time.

## Architecture

```
src/
  app/                layout (fonts, metadata, theme script), page, OG image, icons, sitemap, robots
  data/portfolio.ts   ← all content + placeholders
  components/
    sections/         Navbar, Hero, About, Work → ProjectShowcase, MoreProjects → HoverPreviewList,
                      Experience → Timeline, Skills, Certifications → CertCard, Contact
    ui/               StreamingText, RetrievalLabel, SectionHeader, CommandPalette, MagneticButton,
                      Cursor, SmartLink, ThemeToggle, Toast, Icons
    mocks/            BrowserFrame, DocuMindMock, InterviewIQMock (coded placeholders)
    three/            EmbeddingBackground (loader + static fallback), EmbeddingField (r3f)
    providers/        SmoothScroll (Lenis ↔ GSAP ticker), SectionObserver, Motion
  hooks/useMedia.ts   reduced-motion / pointer / breakpoint hooks
  lib/                tiny external store, scroll helpers, site URL, build-time asset checks
```

- **Embedding field.** Loaded with `next/dynamic` (`ssr: false`) only on desktop with a fine pointer, WebGL support and adequate CPU/RAM, after the browser is idle. Everyone else gets the static gradient.
- **Reduced motion.** No particles, no Lenis, no streaming (text appears at once), no skill drift. Framer Motion runs with `reducedMotion="user"`.
- **⌘K / Ctrl+K.** Fuzzy, client-side search across sections, projects, skills, certifications and actions.

## Deploy to Vercel

```bash
npx vercel --prod
```

The first run asks you to log in and link the project; accept the defaults (Next.js is detected automatically). After that, set `identity.siteUrl` to the URL it gives you, or your custom domain, and run the command again.
