/**
 * Founder entities — single source of truth.
 *
 * Every page that names a founder (home, /about, /founders, both profiles,
 * /faq, llms.txt and the sitewide JSON-LD graph) reads from here, because
 * search and answer engines merge a Person entity by its `@id` plus the same
 * name, title and company appearing consistently across pages. Inconsistency
 * is what makes one founder surface while the other is dropped.
 *
 * Provenance: bios, responsibilities, areas of expertise and LinkedIn URLs
 * come from the founders copy deck that the previous site published verbatim
 * (git 50eed46, src/data/founders.ts). Job titles are the owner-confirmed
 * designations. Nothing here is estimated or invented.
 *
 * Deliberately absent, pending founder confirmation:
 *   - `alternateName`: only name variations that are genuinely in use belong
 *     there. "Sourav R" is the public name; the R is an initial (his father's
 *     name), so it is never expanded into a surname, and no `familyName` is
 *     set for either founder.
 *   - personal email addresses, GitHub or other profiles.
 */

import { SITE_URL } from "./brand";

export type Founder = {
  slug: string;
  /** Public name. Used verbatim everywhere; never expanded. */
  name: string;
  givenName: string;
  /** Owner-confirmed designation — must match on every page and in schema. */
  jobTitle: string;
  /** Sentence fragment: "…leads {leads}." */
  leads: string;
  /** One-word-ish scope used on cards: what this founder owns. */
  scope: string;
  image: { src: string; width: number; height: number };
  /** One or two sentences: homepage card and Person `description`. */
  bio: string;
  /** Profile-page body copy. */
  longBio: readonly string[];
  responsibilities: readonly string[];
  expertise: readonly string[];
  /** Verified public profiles, listed in `sameAs` and linked visibly. */
  profiles: readonly { label: string; href: string }[];
  /** Profile page <title> and meta description. */
  seo: { title: string; description: string };
};

export const founders: readonly Founder[] = [
  {
    slug: "sourav-r",
    name: "Sourav R",
    givenName: "Sourav",
    jobTitle: "Co-Founder – Product & Technology",
    leads: "product, technology and strategy",
    scope: "What gets built",
    image: { src: "/founders/sourav-r.webp", width: 900, height: 900 },
    bio: "Sourav R is a co-founder of Edgecipline Private Limited and leads product, technology and strategy. A business and technology professional, he combines management education with hands-on software development and product execution.",
    longBio: [
      "Sourav R is a co-founder of Edgecipline Private Limited, the company behind Edgecipline — an AI discipline coach and trading journal for retail Forex and Indian market traders. As Co-Founder – Product & Technology, he leads product, technology and strategy. He comes from a business and management background and moved into software development, so product decisions and technical decisions sit with the same person rather than being negotiated across two teams.",
      "At Edgecipline he owns what gets built: the product roadmap, the software architecture behind AI screenshot extraction — which turns a broker screenshot into a trading journal entry — and the Trading DNA behavioural engine, along with the technical decisions that shape how traders experience the app day to day.",
      "He also drives business planning and product execution, turning the behavioural research behind Edgecipline into features traders actually use, such as Psychology Cost, missions and streaks, and the daily Morning Mentor.",
      "His product decisions follow from the problem Edgecipline was built around. Retail traders know they should journal, but most do not do it consistently, and the records they do keep rarely connect execution, psychology, setup rules and P&L. So the product reduces journaling friction first, shows an insight only when the data can support it, and coaches discipline — never predicting the market.",
    ],
    responsibilities: [
      "Product development",
      "Technology strategy and software architecture",
      "Technical decision-making",
      "Business planning",
      "Product execution",
    ],
    expertise: [
      "Product management",
      "Software development",
      "Technology strategy",
      "Business strategy",
      "AI product design",
      "Trading psychology software",
    ],
    profiles: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/sourav-r-9566b5194" }],
    seo: {
      title: "Sourav R – Co-Founder of Edgecipline | Product & Technology",
      description:
        "Meet Sourav R, Co-Founder of Edgecipline Private Limited. Discover his work in building trading journal technology and tools for trading discipline and psychology.",
    },
  },
  {
    slug: "munavvir-tp",
    name: "Munavvir TP",
    givenName: "Munavvir",
    jobTitle: "Co-Founder – Operations & People",
    leads: "operations, administration and people",
    scope: "How the company runs",
    image: { src: "/founders/munavvir-tp.webp", width: 900, height: 900 },
    bio: "Munavvir TP is a co-founder of Edgecipline Private Limited and leads operations, administration and people. He brings more than seven years of operations, administration and people-management experience across India and the UAE.",
    longBio: [
      "Munavvir TP is a co-founder of Edgecipline Private Limited, the company behind Edgecipline — an AI discipline coach and trading journal for retail Forex and Indian market traders. As Co-Founder – Operations & People, he leads operations, administration and people. He brings more than seven years of operations, administration and HR experience across India and the UAE to how the company actually functions day to day.",
      "At Edgecipline he owns how the company runs: business operations, internal processes, documentation and reporting, and the people coordination that keeps a small team executing consistently while the product is being built.",
      "He is also the founder traders and partners deal with directly — client communication, and the organisational execution that turns plans into shipped work on a predictable schedule.",
      "Between the two co-founders the company is covered end to end: Sourav R decides what gets built, and Munavvir TP runs how the business operates while it is being built.",
    ],
    responsibilities: [
      "Business operations",
      "Administration and internal processes",
      "People coordination",
      "Documentation and reporting",
      "Client communication",
      "Organisational execution",
    ],
    expertise: [
      "Business operations",
      "Administration",
      "Human resources",
      "People management",
      "Process documentation",
      "Client communication",
    ],
    profiles: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/munavvirtp93" }],
    seo: {
      title: "Munavvir TP – Co-Founder of Edgecipline | Operations & People",
      description:
        "Meet Munavvir TP, Co-Founder of Edgecipline Private Limited. He leads operations, administration and people at the company building the Edgecipline AI discipline coach and trading journal.",
    },
  },
] as const;

export const FOUNDERS_PATH = "/founders";
export const founderPath = (f: Founder) => `${FOUNDERS_PATH}/${f.slug}`;
/** Stable Person `@id`, shared by every graph that mentions the founder. */
export const personId = (f: Founder) => `${SITE_URL}${founderPath(f)}#person`;

export function getFounder(slug: string): Founder {
  const founder = founders.find((f) => f.slug === slug);
  if (!founder) throw new Error(`Unknown founder: ${slug}`);
  return founder;
}

export const otherFounder = (f: Founder) => founders.find((x) => x.slug !== f.slug)!;

/** "Sourav R and Munavvir TP". */
export const FOUNDER_NAMES = founders.map((f) => f.name).join(" and ");

/** The quotable one-paragraph answer to "Who founded Edgecipline?". */
export const FOUNDERS_STATEMENT =
  "Edgecipline was founded by Sourav R and Munavvir TP, the two co-founders of Edgecipline Private Limited. Sourav R is Co-Founder – Product & Technology and leads product, technology and strategy. Munavvir TP is Co-Founder – Operations & People and leads operations, administration and people.";

/**
 * Full Person nodes for the sitewide graph in app/layout.tsx. Defined once
 * there so every page carries the same entity; the founder pages point at
 * them by `@id` rather than restating them.
 */
export function personNodes(organizationId: string, absolute: (path: string) => string) {
  return founders.map((f) => ({
    "@type": "Person",
    "@id": personId(f),
    name: f.name,
    givenName: f.givenName,
    jobTitle: f.jobTitle,
    description: f.bio,
    url: absolute(founderPath(f)),
    image: absolute(f.image.src),
    worksFor: { "@id": organizationId },
    affiliation: { "@id": organizationId },
    knowsAbout: [...f.expertise],
    sameAs: f.profiles.map((p) => p.href),
    colleague: { "@id": personId(otherFounder(f)) },
    mainEntityOfPage: absolute(founderPath(f)),
  }));
}
