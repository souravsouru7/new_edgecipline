import type { MetadataRoute } from "next";

import { CONTENT_UPDATED, absoluteUrl } from "@/data/brand";
import { FOUNDERS_PATH, founderPath, founders } from "@/data/founders";
import { legalDateModified, legalDocs } from "@/data/legal";

/**
 * The sitemap. Every URL is absolute and canonical.
 *
 * ON `lastModified`
 * -----------------
 * It is set only where a real date exists: the legal documents carry the "Last updated" line
 * printed on the page itself, and the marketing pages carry CONTENT_UPDATED,
 * the day their content was last rewritten. Never stamp "today" on a build. A
 * sitemap date is a claim about when the content changed, and stamping today
 * onto eight marketing pages that did not change is the kind of false
 * freshness signal crawlers learn to discount — after which the dates that
 * *are* true stop being believed either.
 *
 * ON `priority` AND `changeFrequency`
 * -----------------------------------
 * Google ignores both, and has said so for years; Bing treats them as hints at
 * best. They are kept because they cost nothing and other consumers of the
 * file still read them — but they are not levers. Nothing about this site's
 * ranking will change by editing a number below.
 */

/** The legal pages' own "Last updated" line, as a Date the sitemap can emit. */
function legalModified(updated: string) {
  const iso = legalDateModified(updated);
  return iso ? new Date(`${iso}T00:00:00Z`) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const at = absoluteUrl;
  // Every marketing page was rewritten for PRD v4.0 on this date (see CONTENT_UPDATED).
  const updated = new Date(`${CONTENT_UPDATED}T00:00:00Z`);
  return [
    {
      url: at("/"), lastModified: updated,
      priority: 1,
      changeFrequency: "weekly",
      images: [at("/opengraph-image")],
    },
    {
      url: at("/features"), lastModified: updated,
      priority: 0.8,
      changeFrequency: "monthly",
      images: [at("/features/opengraph-image")],
    },
    { url: at("/how-it-works"), lastModified: updated, priority: 0.8, changeFrequency: "monthly", images: [at("/how-it-works/opengraph-image")] },
    { url: at("/forex"), lastModified: updated, priority: 0.8, changeFrequency: "monthly", images: [at("/forex/opengraph-image")] },
    { url: at("/indian-markets"), lastModified: updated, priority: 0.8, changeFrequency: "monthly", images: [at("/indian-markets/opengraph-image")] },
    { url: at("/pricing"), lastModified: updated, priority: 0.8, changeFrequency: "monthly", images: [at("/pricing/opengraph-image")] },
    { url: at("/about"), lastModified: updated, priority: 0.6, changeFrequency: "yearly", images: [at("/about/opengraph-image")] },
    {
      url: at(FOUNDERS_PATH), lastModified: updated, priority: 0.6, changeFrequency: "yearly",
      images: founders.map((f) => at(f.image.src)),
    },
    ...founders.map((f) => ({
      url: at(founderPath(f)),
      lastModified: updated,
      priority: 0.6,
      changeFrequency: "yearly" as const,
      images: [at(f.image.src)],
    })),
    { url: at("/faq"), lastModified: updated, priority: 0.6, changeFrequency: "monthly" },
    { url: at("/contact"), lastModified: updated, priority: 0.5, changeFrequency: "yearly" },
    ...legalDocs.map((doc) => ({
      url: at(`/${doc.slug}`),
      lastModified: legalModified(doc.updated),
      priority: 0.3,
      changeFrequency: "yearly" as const,
    })),
  ];
}
