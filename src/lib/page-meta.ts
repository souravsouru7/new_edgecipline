import type { Metadata } from "next";

import { BRAND_NAME, CONTENT_UPDATED, OG_LOCALE, ORGANIZATION_ID, TWITTER_DEFAULTS, WEBSITE_ID, absoluteUrl } from "@/data/brand";

/**
 * Per-page metadata in one call: unique title/description, canonical, Open
 * Graph and Twitter. No `images`: a segment's `opengraph-image.tsx` (or the
 * sitewide card) supplies them through the file convention.
 */
export function pageMeta({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { siteName: BRAND_NAME, locale: OG_LOCALE, type: "website", title, description, url },
    twitter: { ...TWITTER_DEFAULTS, card: "summary_large_image", title, description },
  };
}

/**
 * The WebPage + BreadcrumbList nodes every inner page carries. They point at
 * the sitewide graph in app/layout.tsx by `@id` instead of restating it.
 */
export function pageGraph({
  path,
  title,
  description,
  crumb,
  type = "WebPage",
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  crumb: string;
  type?: string;
  extra?: readonly unknown[];
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        dateModified: CONTENT_UPDATED,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      },
      ...extra,
    ],
  };
}
