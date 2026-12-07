import type { Metadata } from "next";

import { BRAND_NAME, CONTENT_UPDATED, OG_LOCALE, ORGANIZATION_ID, TWITTER_DEFAULTS, WEBSITE_ID, absoluteUrl } from "@/data/brand";

/**
 * Per-page metadata in one call: unique title/description, canonical, Open
 * Graph and Twitter. No `images`: a segment's `opengraph-image.tsx` (or the
 * sitewide card) supplies them through the file convention.
 */
export function pageMeta({
  path,
  title,
  description,
  profile,
}: {
  path: string;
  title: string;
  description: string;
  /** Founder profiles: Open Graph `profile` type instead of `website`. */
  profile?: { firstName: string };
}): Metadata {
  const url = absoluteUrl(path);
  const og = profile
    ? { type: "profile" as const, firstName: profile.firstName }
    : { type: "website" as const };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { siteName: BRAND_NAME, locale: OG_LOCALE, ...og, title, description, url },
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
  parents = [],
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  crumb: string;
  type?: string;
  /** Intermediate breadcrumb levels between Home and this page: [name, path]. */
  parents?: readonly (readonly [string, string])[];
  extra?: readonly unknown[];
}) {
  const url = absoluteUrl(path);
  const trail: [string, string][] = [["Home", absoluteUrl("/")], ...parents.map(([n, p]) => [n, absoluteUrl(p)] as [string, string]), [crumb, url]];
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
        itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
      ...extra,
    ],
  };
}
