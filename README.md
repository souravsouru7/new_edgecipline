# Edgecipline

Marketing site for **Edgecipline** — an AI trading journal and discipline coach
that helps traders understand their behaviour, break bad habits and build
lasting consistency.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Firebase Admin

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script           | What it does                          |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Dev server (Turbopack)                |
| `npm run build`  | Production build                      |
| `npm run start`  | Serve the production build            |
| `npm run lint`   | ESLint                                |
| `npx tsc --noEmit` | Type-check without emitting         |

### Environment

Create `.env.local`:

```ini
# Optional preview marker. Production canonicals stay on www.edgecipline.com.
# Set this to the preview origin on non-Vercel preview deployments so all pages
# emit noindex. Vercel previews are detected automatically via VERCEL_ENV.
# NEXT_PUBLIC_SITE_URL=https://preview.example.com

# Firebase service account — required only by the two form endpoints below.
# Without it they return 503 and the forms show a fallback contact address.
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Search-engine ownership tokens. Optional: each meta tag is omitted entirely
# when its variable is unset, so an unverified property never ships an empty
# one. Take the value only — the token, not the whole <meta> tag.
# Google:  Search Console → Add property → HTML tag → content="..."
# Bing:    Webmaster Tools → Add site → Option 2 (HTML meta tag) → content="..."
# NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
# NEXT_PUBLIC_BING_SITE_VERIFICATION=
```

| Variable | Required | What it does |
| -------- | -------- | ------------ |
| `NEXT_PUBLIC_SITE_URL` | no | Marks a non-Vercel preview so every page emits `noindex`. |
| `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY` | for the forms | Waitlist and contact submissions. Absent → both endpoints return 503. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | no | `google-site-verification` meta tag for Search Console. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | no | `msvalidate.01` meta tag for Bing Webmaster Tools. |

### SEO launch checklist

Things outside the code that brand recognition depends on:

- [x] Google Search Console property verified.
- [x] Vercel → Domains: `edgecipline.com` 301-redirects to `https://www.edgecipline.com`.
- [x] `new-edgecipline-nine.vercel.app` redirects to www (see `redirects()` in `next.config.ts`).
- [ ] Production env: `NEXT_PUBLIC_SITE_URL` is unset or exactly `https://www.edgecipline.com`. Any other value makes the whole site `noindex`.
- [ ] Search Console: submit `/sitemap.xml`, then request indexing of `/`.
- [ ] Every social profile in `src/data/brand.ts` (`SOCIAL_PROFILES`) links back to the site and spells the name "Edgecipline".
- [ ] When the Android app is on Google Play, uncomment `sameAs: ["PLAY_STORE_URL_HERE"]` in the SoftwareApplication node in `src/app/layout.tsx` and put the real URL in.

## Layout

```
docs/               the source of truth: PRD v3 (md + pdf), the Pre-Launch
                    Website Blueprint, the design brief and design tokens
src/
  app/              routes (one folder per page) + globals.css (base + Tailwind)
    layout.tsx        the persistent chrome: header, <main>, footer, dialog
    api/              waitlist + contact endpoints
  components/
    site/             the shared marketing kit: SiteShell (page frame + view
                      transition), header, footer, motion, page blocks,
                      MarketPage, tokens (site/pages modules, site-global.css)
    home/             homepage-only: loader, 3D hero laptop, product tour,
                      assessment, mistake calculator, diagrams
    contact/ faq/ legal/ status/ waitlist/   page-specific pieces
  data/             all site copy — one module per domain, from the PRD
  lib/              metadata helpers, llms.txt, Firebase Admin, submissions
public/             only files the site references (brand, home art, screens)
```

### Pages (Pre-Launch Website Blueprint, §2)

Home, Features, How It Works, Forex, Indian Markets, Pricing, About, FAQ and
Contact & Support, plus Privacy, Terms and Account deletion. Removed old URLs
(`/story`, `/blog`, `/founders`, `/feed.xml`) permanently redirect in
`next.config.ts`.

### Content lives in `src/data`

Copy is **not** inlined in components. Each module in `src/data` is the single
source of truth for its domain, taken from `docs/prd-v3.md` and the Website
Blueprint. `src/data/brand.ts` holds the brand entity — name, URLs, logo,
social profiles, launch status — that every page's metadata and JSON-LD graph
references by `@id`. Change a fact there and it changes everywhere.

## Conventions

- **Genuine data only.** Every product statement is a PRD fact; screens are
  real app screenshots. No sample values, ratings, testimonials or invented
  statistics (also stated in `/llms.txt` and on /about).
- **Loader.** `HomeOpener` covers the homepage until the 3D laptop is
  compiled and rendering (or the real screenshot is decoded), with real
  progress; then it lifts and the lid opens. Shown once per page load.
- **Motion.** One layer, `src/components/site/SiteMotion.tsx` (GSAP + Lenis,
  lazy-loaded). Elements opt in with `data-anim="…"`; content is fully visible
  without JavaScript, and `prefers-reduced-motion` turns it all off. Page
  changes use React `<ViewTransition>`.
- **`public/` holds only referenced files.**
