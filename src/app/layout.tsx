import type { Metadata, Viewport } from "next";
import { inter, jakarta } from "@/components/site/fonts";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import s from "@/components/site/site.module.css";
import { WebVitals } from "@/components/WebVitals";
import { WaitlistDialog } from "@/components/waitlist/WaitlistDialog";
import {
  AREA_SERVED,
  BRAND_ALTERNATE_NAMES,
  BRAND_DISAMBIGUATION,
  BRAND_ETYMOLOGY,
  BRAND_ID,
  BRAND_NAME,
  BRAND_SLOGAN,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  FOUNDING_YEAR,
  HEADQUARTERS,
  LEGAL_NAME,
  IS_PREVIEW_DEPLOYMENT,
  LOGO_PATH,
  LOGO_SIZE,
  OG_IMAGE_PATH,
  OG_IMAGE_SIZE,
  ORGANIZATION_ID,
  SITE_ALTERNATE_NAMES,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_PROFILES,
  SOFTWARE_ID,
  TWITTER_HANDLE,
  WEBSITE_ID,
  absoluteUrl,
  jsonLd,
} from "@/data/brand";
import { founders, personId, personNodes } from "@/data/founders";
import "./globals.css";
// The marketing site's canvas, shared tokens, Lenis rules and the waitlist
// dialog. Page styling lives in the CSS Modules under components/site/.
import "@/components/site/site-global.css";

/**
 * Type system (owner-approved "Editorial" direction, PRD v3 §1.5):
 *   Bricolage Grotesque  display headlines
 *   Instrument Serif     italic accent words inside headlines
 *   Plus Jakarta Sans    interface and body
 *   JetBrains Mono       numbers, labels and trade data
 * Set on <html> so the top-level waitlist dialog gets them too.
 */
const fontVars = [jakarta.variable, inter.variable].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Page titles read "<page> | Edgecipline", so the coined token appears as a
    // proper noun on every result, not only the home page.
    template: `%s | ${BRAND_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND_NAME,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  robots: IS_PREVIEW_DEPLOYMENT
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
  authors: [{ name: LEGAL_NAME, url: SITE_URL }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    locale: "en_IN",
    images: [{ url: OG_IMAGE_PATH, ...OG_IMAGE_SIZE, alt: `${BRAND_NAME} — ${BRAND_SLOGAN}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
  category: "finance",
  manifest: "/manifest.webmanifest",
  /**
   * Search-engine ownership tokens, from the environment so a token is never
   * committed and a fork never claims someone else's property. Each key is
   * omitted entirely when its variable is unset — an empty `content` attribute
   * is a failed verification rather than an absent one.
   *
   * `NEXT_PUBLIC_` is correct here despite these rendering server-side: they
   * are public by definition, since the whole point is that they appear in the
   * HTML every visitor can read.
   */
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
};

/**
 * The viewport. Marketing pages use the "Fresh Mint" palette: pure white with
 * light-green sections, so browser chrome stays white.
 *
 * No `maximumScale` or `userScalable`: pinch-zoom stays available.
 */
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

/**
 * The sitewide entity graph.
 *
 * This is the piece the site was missing entirely, and the reason a coined
 * brand name gets treated as a typo: nothing told search engines that
 * Edgecipline is a named thing with a canonical URL, a logo and official
 * profiles. Each node has a stable `@id` that every page references
 * instead of declaring its own anonymous copy:
 *
 *   Organization  the company, with sameAs pointing at the real profiles
 *   WebSite       the site, publisher-linked to the Organization
 *   Brand         the name itself, carrying the etymology as a disambiguating
 *                 description — "a portmanteau of Edge and discipline… not a
 *                 misspelling" — which is the honest way to state this
 *   SoftwareApplication  the product
 *   Person ×2     the co-founders (src/data/founders.ts), linked to the
 *                 Organization by `founder` / `worksFor` and to their
 *                 /founders/<slug> profile pages by `url` and `@id`
 *
 * Deliberately absent: `aggregateRating`, `review` and `offers`. There are no
 * ratings to report and no public checkout on this site, and inventing either is both a policy
 * violation and a misrepresentation. Pricing lives in the visible copy on
 * /pricing instead.
 */
const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      // `name` is the entity name Google shows and matches on, so it is the
      // brand; the registered company name goes in `legalName`.
      name: BRAND_NAME,
      legalName: LEGAL_NAME,
      alternateName: BRAND_ALTERNATE_NAMES,
      url: absoluteUrl("/"),
      email: CONTACT_EMAIL,
      slogan: BRAND_SLOGAN,
      disambiguatingDescription: BRAND_DISAMBIGUATION,
      // How the site decides what it may claim (no invented figures, no
      // signals, launch status stated plainly) — a trust signal for search
      // engines and answer engines alike.
      publishingPrinciples: absoluteUrl("/about#principles"),
      description: SITE_DESCRIPTION,
      foundingDate: FOUNDING_YEAR,
      // Both co-founders, by the same @id their profile pages use. The full
      // Person nodes are defined once, at the end of this graph.
      founder: founders.map((f) => ({ "@id": personId(f) })),
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 2 },
      knowsAbout: ["Trading psychology", "Trading discipline", "Trading journals", "Forex trading", "Indian F&O options trading", "AI coaching"],
      address: { "@type": "PostalAddress", ...HEADQUARTERS },
      areaServed: [...AREA_SERVED],
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(LOGO_PATH),
        ...LOGO_SIZE,
      },
      image: absoluteUrl(OG_IMAGE_PATH),
      sameAs: SOCIAL_PROFILES,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_EMAIL,
          areaServed: "IN",
          availableLanguage: ["en"],
        },
      ],
      brand: { "@id": BRAND_ID },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: BRAND_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      keywords: ["Edgecipline", "Edgecipline app", "AI discipline coach", "AI trading coach", "trading discipline coach", "trading psychology coach", "Forex trading coach", "F&O trading coach", "trading journal"],
      publisher: { "@id": ORGANIZATION_ID },
      about: { "@id": BRAND_ID },
    },
    {
      "@type": "Brand",
      "@id": BRAND_ID,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAMES,
      // States the coined spelling plainly, without ever putting a
      // misspelling into a name field.
      description: `${BRAND_SLOGAN} ${BRAND_ETYMOLOGY}`,
      disambiguatingDescription: BRAND_DISAMBIGUATION,
      logo: absoluteUrl(LOGO_PATH),
      url: absoluteUrl("/"),
    },
    {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: BRAND_NAME,
      applicationCategory: "FinanceApplication",
      applicationSubCategory: "AI trading discipline coach",
      disambiguatingDescription: BRAND_DISAMBIGUATION,
      operatingSystem: ["Web", "Android", "iOS"],
      description: SITE_DESCRIPTION,
      url: absoluteUrl("/"),
      inLanguage: "en-IN",
      publisher: { "@id": ORGANIZATION_ID },
      brand: { "@id": BRAND_ID },
      // Uncomment once the Android app is public on Google Play.
      // sameAs: ["PLAY_STORE_URL_HERE"],
      dateModified: CONTENT_UPDATED,
      isAccessibleForFree: true,
      featureList: [
        "AI Coach Chat, AI Loss Debrief and AI Pre-market Plan grounded in your own trades",
        "Mind Score: a 0-100 trading psychology score that never uses P&L",
        "AI Leak Scan and Psychology Cost: what emotions and broken rules cost you in money",
        "Tilt Guard and P&L without mistakes",
        "Snap your trade: OCR and AI trade extraction from broker screenshots, plus five-tap Quick log",
        "Forex and Indian Market (stocks and F&O) modes",
        "Setup Builder, setup scoring and pre-trade checklists",
        "Performance analytics by instrument, strategy, session and time",
        "Psychology analytics, Psychology Cost and revenge/tilt detection",
        "Intelligence Hub, AI Coach insights and Trading DNA report",
        "Missions, 30-Day Discipline Programme, journal, checklist and rule streaks",
        "Morning Mentor, evening reflection, weekly reports, Report Card, Monthly review and Coach Letter",
      ],
    },
    // The two co-founders. Each profile page's ProfilePage points here by @id.
    ...personNodes(ORGANIZATION_ID, absoluteUrl),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${fontVars} h-full antialiased`}
      // The homepage opener and Lenis set classes/attributes on <html> before
      // or during hydration; descendants remain strict hydration checks.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Some browser extensions (form fillers / download managers) stamp
            `fdprocessedid` onto every button and input before React hydrates,
            which React reports as a hydration mismatch. This strips that one
            attribute as soon as it appears, so the server HTML and the client
            agree. It touches nothing else and does no work when the extension
            is absent. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var a='fdprocessedid',s=function(n){n.removeAttribute&&n.removeAttribute(a)};document.querySelectorAll('['+a+']').forEach(s);new MutationObserver(function(l){for(var i=0;i<l.length;i++)s(l[i].target)}).observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:[a]})}catch(e){}",
          }}
        />
        {/* rel=me links for entity verification */}
        {SOCIAL_PROFILES.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
        {/* Plain-text summaries written for AI assistants and answer engines. */}
        <link rel="alternate" type="text/plain" title="Edgecipline summary for AI assistants" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="Edgecipline full facts for AI assistants" href="/llms-full.txt" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteGraph) }} />
        {/* The persistent site chrome: rendered once, kept across client
            navigations. Pages render their sections inside <main> through
            components/site/SiteShell. */}
        <div className={`site-page ${s.root}`}>
          <a className={s.skip} href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
        <WaitlistDialog />
        {/* Renders nothing; subscribes to the Core Web Vitals the browser
            reports, so the loader's real-world cost is measurable rather than
            argued about. */}
        <WebVitals />
      </body>
    </html>
  );
}
