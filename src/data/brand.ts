// ─────────────────────────────────────────────────────────────────────────────
// BRAND ENTITY — single source of truth
//
// Used by: the root layout's metadata and JSON-LD graph, robots.ts,
// sitemap.ts, and every page that emits a canonical, an Open Graph tag or a
// schema node.
//
// "Edgecipline" is a coined brand name (Edge + discipline). It is NOT a
// misspelling of "discipline". Search engines stop treating a coined name as a
// typo once they consistently see one entity: the same name, URL, logo and @id
// on every page, cross-confirmed by the social profiles in SOCIAL_PROFILES.
//
//   ⚠ Never put the word "discipline" on its own in a `name` or
//     `alternateName` field. An alternateName must be a real alternative name
//     for this brand — never a competitor's name, never a deliberate
//     misspelling. Spaced or hyphenated forms of the exact spelling ("Edge
//     Cipline") are fine: they are how people type the name. Feeding a misspelling into alternateName teaches search
//     engines the opposite of what we want.
//
// This module exists because the facts below were previously restated in
// fourteen separate files. Entity recognition depends on those facts agreeing
// everywhere, so they are defined once here and imported.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Canonical origin.
 *
 * The verified www host is fixed here so staging builds cannot accidentally
 * publish staging URLs as canonicals, social URLs, or entity identifiers.
 */
export const SITE_URL = "https://www.edgecipline.com";

/** Preview deployments keep production canonicals, but must not be indexed. */
export const IS_PREVIEW_DEPLOYMENT =
  (process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production") ||
  (process.env.NEXT_PUBLIC_SITE_URL !== undefined &&
    process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "") !== SITE_URL);

/** Absolute URL for a site-relative path. Always returns a string. */
export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

/** Primary name — matches the casing used in the visible site copy. */
export const BRAND_NAME = "Edgecipline";

/** The legal entity, as the contact and legal pages state it. */
export const LEGAL_NAME = "Edgecipline Private Limited";

/**
 * The year the company was incorporated. It feeds the Organization node's
 * `foundingDate` and the contact page's line, so the two can never disagree.
 * Not the same thing as the product timeline on /about, which starts earlier.
 */
export const FOUNDING_YEAR = "2026";

/**
 * When the marketing content last changed in substance (PRD v4.0 refresh and
 * redesign). Feeds the sitemap's lastModified and dateModified in structured
 * data, so crawlers and answer engines see real freshness. Update it only when
 * page content actually changes.
 */
export const CONTENT_UPDATED = "2026-12-07";

/** All-caps wordmark, the spaced forms, and the product variants people type. */
export const BRAND_ALTERNATE_NAMES = [
  "EDGECIPLINE",
  "Edge Cipline",
  "Edge-cipline",
  "Edgecipline App",
  "Edgecipline AI Discipline Coach",
];

/** WebSite alternates feed Google's "site name" — keep them short. */
export const SITE_ALTERNATE_NAMES = ["EDGECIPLINE", "edgecipline.com"];

/**
 * Default <title>. It opens with the exact coined token followed by a pipe, so
 * it reads as a proper noun rather than a query to spell-correct.
 */
export const SITE_TITLE =
  "Edgecipline | AI Discipline Coach for Forex & Indian Traders";

/** Shown on the home page, in OG tags and as the WebSite description. */
export const SITE_DESCRIPTION =
  "Edgecipline is the AI Discipline Coach for Forex and Indian market traders. Just screenshot your broker — your coach logs the trade, shows what your emotions cost you, and tells you what to fix next. Official launch coming soon.";

/**
 * Launch status, as confirmed by the owner. The web app is ready; Android is
 * in testing with a limited group of users; iOS is in development; and the
 * official public launch across platforms follows iOS. The Android app is not
 * promoted before that launch: no Google Play link or download CTA. Never state
 * a launch date, describe iOS as available, describe Android as unpublished,
 * or call the product invite-only. Reused wherever the site states its status,
 * so every page says the same thing.
 */
export const LAUNCH_STATUS =
  "The Edgecipline web app is ready. Android testing is underway with a limited group of users, and the iOS app is in development. The official public launch across all platforms will follow once iOS is ready.";


/**
 * The brand slogan, as it appears in the footer and on the Open Graph card.
 * This is the approved wording; BRAND_PROMISE below is the longer positioning
 * line, which is a description rather than a slogan.
 */
export const BRAND_SLOGAN = "Discipline Over Emotion";

/** PRD v4.0 §1.3 sign-off. */
export const BRAND_SIGNOFF = "Edgecipline. Trade with discipline.";

/** PRD v4.0 §1.1 one-line definition, verbatim. */
export const PRODUCT_DEFINITION =
  "Edgecipline is an AI discipline coach for retail traders. It builds your trading journal from broker screenshots, then shows you — with your own data — what makes you money, what costs you money, and what to do next.";

export const BRAND_PROMISE ="Not just a journal — a discipline coach.";

export const BRAND_ETYMOLOGY =
  "Edgecipline is a coined brand name, a portmanteau of 'Edge' and 'discipline'. It is spelled E-D-G-E-C-I-P-L-I-N-E and is not a misspelling of 'discipline'.";

/**
 * schema.org `disambiguatingDescription` for the Organization, Brand and
 * SoftwareApplication nodes — tells search and answer engines, in plain
 * words, that the coined name is not the dictionary word.
 */
export const BRAND_DISAMBIGUATION =
  "Edgecipline is a coined brand name (Edge + discipline) for an AI discipline coach for retail traders — not a misspelling of the word 'discipline'.";

export const CONTACT_EMAIL = "support@edgecipline.com";
export const TWITTER_HANDLE = "@edgecipline";

/**
 * Next replaces a parent's `twitter` / `openGraph` object wholesale when a page
 * sets its own, so pages spread these back in to keep the handle and locale.
 */
export const TWITTER_DEFAULTS = { site: TWITTER_HANDLE, creator: TWITTER_HANDLE } as const;
export const OG_LOCALE = "en_IN";

export const HEADQUARTERS = {
  addressLocality: "Kozhikode",
  addressRegion: "Kerala",
  addressCountry: "IN",
} as const;
export const HEADQUARTERS_DISPLAY = "Kozhikode, Kerala, India";

/**
 * The brand mark the Organization node points at.
 *
 * The supplied stacked lockup with its black plate lifted off, so the same
 * artwork serves the page, the schema graph and anything that embeds it.
 * /brand/mark.webp is the angular E on its own, for places too small for the
 * wordmark.
 */
export const LOGO_PATH = "/brand/logo.webp";
export const LOGO_SIZE = { width: 1200, height: 1377 } as const;

/** The generated Open Graph card served at /opengraph-image. */
export const OG_IMAGE_PATH = "/opengraph-image";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/**
 * Profiles listed in schema `sameAs`. Only list profiles that exist, are
 * public, and link back here — a dead or unrelated profile weakens entity
 * matching instead of helping it. These are the four the site itself links to
 * from the contact page.
 */
export const SOCIAL_PROFILES = [
  "https://twitter.com/edgecipline",
  "https://www.linkedin.com/company/edgecipline",
  "https://www.instagram.com/edgecipline",
  "https://www.youtube.com/@edgecipline",
];

/** Markets the product is built for, used in schema `areaServed`/`audience`. */
export const AREA_SERVED = ["IN", "Worldwide"] as const;

// Stable JSON-LD node ids. Every page references these instead of declaring a
// fresh anonymous Organization, so crawlers merge everything into one entity.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BRAND_ID = `${SITE_URL}/#brand`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;


/**
 * Serialises JSON-LD for `dangerouslySetInnerHTML`, escaping `<` so a string
 * in the data can never terminate the script element early.
 */
export function jsonLd(graph: unknown) {
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
