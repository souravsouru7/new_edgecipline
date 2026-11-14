import type { Metadata } from "next";
import { preload } from "react-dom";

import { HomePage } from "@/components/home/HomePage";
import {
  BRAND_ID,
  BRAND_NAME,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SOFTWARE_ID,
  WEBSITE_ID,
  absoluteUrl,
  jsonLd,
} from "@/data/brand";
import { features } from "@/data/features";
import { homeFaq, workflowSteps } from "@/data/home";

export const metadata: Metadata = {
  // The home page is the one title that should not take the "| Edgecipline"
  // template, because the brand token already opens it.
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: absoluteUrl("/") },
};

/**
 * Home-page-only nodes. The sitewide Organization / WebSite / Brand /
 * SoftwareApplication graph lives in app/layout.tsx; these point at it by
 * `@id` rather than restating it, so crawlers merge them into one entity
 * instead of seeing two companies with the same name.
 *
 * The ItemList is the useful part for AI retrieval: it names all fourteen
 * capabilities and links each to its anchor on /features, so a retrieval tool
 * reading the home page can see what the product does and where each feature
 * is documented.
 */
const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl("/")}#webpage`,
      url: absoluteUrl("/"),
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mentions: [{ "@id": BRAND_ID }, { "@id": SOFTWARE_ID }],
      inLanguage: "en-IN",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": `${absoluteUrl("/")}#features`,
      name: `${BRAND_NAME} features`,
      description: `The ${features.length} capabilities that make up ${BRAND_NAME}.`,
      numberOfItems: features.length,
      itemListElement: features.map((feature, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: feature.title,
        description: feature.tagline,
        url: `${absoluteUrl("/features")}#${feature.id}`,
      })),
    },
    /**
     * The screenshot-to-journal process the page shows under "How It Works", in the
     * machine-readable form.
     *
     * `HowTo` no longer produces a rich result in Google — that was retired in
     * 2023 — so this is not here for a search appearance. It is here because
     * "how does Edgecipline work" is one of the few questions an answer engine
     * will actually be asked about the product, and a `HowTo` with
     * named, ordered steps is the shape that answers it. Each step's
     * text comes from the rendered component, so the two cannot diverge.
     *
     * No `totalTime`, no `estimatedCost`, no `supply`: those values are not
     * defined for this workflow.
     */
    {
      "@type": "HowTo",
      "@id": `${absoluteUrl("/")}#how-it-works`,
      name: `How ${BRAND_NAME} works`,
      description: "Upload a broker screenshot, review the extracted fields, and save a structured trade.",
      inLanguage: "en-IN",
      step: workflowSteps.map((item, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: item.title,
        text: item.text,
        url: `${absoluteUrl("/")}#how-it-works`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${absoluteUrl("/")}#faq`,
      url: `${absoluteUrl("/")}#faq`,
      name: `${BRAND_NAME} frequently asked questions`,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${absoluteUrl("/")}#webpage` },
      mainEntity: homeFaq.map((item) => ({
        "@type": "Question",
        "@id": `${absoluteUrl("/")}#faq-${item.id}`,
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function Home() {
  // The hero laptop's first screen texture — fetch it with the HTML.
  preload("/home/screens/dashboard.webp", { as: "image", fetchPriority: "high" });
  // The screens the laptop cycles through are decoded under the loader too.
  for (const src of ["/home/screens/intelligence-hub.webp", "/home/screens/analytics.webp", "/home/screens/trading-dna.webp"]) {
    preload(src, { as: "image" });
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeGraph) }} />
      <HomePage />
    </>
  );
}
