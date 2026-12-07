import Link from "next/link";

import { FounderCards } from "@/components/founders/FounderCards";
import { NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import s from "@/components/site/site.module.css";
import { LEGAL_NAME, ORGANIZATION_ID, absoluteUrl, jsonLd } from "@/data/brand";
import { FOUNDERS_PATH, FOUNDERS_STATEMENT, founderPath, founders, personId } from "@/data/founders";
import { faqItems } from "@/data/faq";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = FOUNDERS_PATH;
const title = "Founders of Edgecipline – Sourav R & Munavvir TP";
const description =
  "Edgecipline Private Limited was founded by Sourav R (Co-Founder – Product & Technology) and Munavvir TP (Co-Founder – Operations & People). Meet the people building the Edgecipline AI discipline coach and trading journal.";

export const metadata = pageMeta({ path, title, description });

/**
 * WebPage about the Organization, listing both Person entities by `@id`. The
 * founder Q&A below is visible text only: /faq already publishes the same
 * questions as FAQPage markup, and one FAQPage per question is the rule.
 */
const graph = pageGraph({
  path,
  title,
  description,
  crumb: "Founders",
  type: "CollectionPage",
  extra: [
    {
      "@type": "ItemList",
      "@id": `${absoluteUrl(path)}#founders`,
      name: "Founders of Edgecipline",
      numberOfItems: founders.length,
      itemListElement: founders.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(founderPath(f)),
        item: { "@id": personId(f) },
      })),
    },
  ],
});
const page = graph["@graph"][0] as Record<string, unknown>;
page.about = { "@id": ORGANIZATION_ID };
page.mainEntity = { "@id": `${absoluteUrl(path)}#founders` };

const founderFaq = faqItems.filter((q) => ["who-are-the-founders", "who-is-sourav-r", "who-is-munavvir-tp", "which-company"].includes(q.id));

export default function FoundersPage() {
  return (
    <SiteShell launchCta="05">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        crumbs={[["Home", "/"], ["Founders"]]}
        label="Founders"
        title={["The founders of", "Edgecipline."]}
        lede={
          <>
            <p>{FOUNDERS_STATEMENT}</p>
            <p>
              Together they run <Link href="/about">{LEGAL_NAME}</Link>, the company building Edgecipline — an AI discipline coach that builds a
              trader’s journal from broker screenshots.
            </p>
          </>
        }
        ctas={false}
        chips={founders.map((f) => `${f.name} · ${f.jobTitle}`)}
      />

      <Section id="founders" n="02" tone="ink2" label="Co-founders" title={["Two co-founders.", "One owns what gets built, one owns how it runs."]}>
        <FounderCards />
      </Section>

      <Section id="founder-questions" n="03" layout="split" label="Questions" title={["Who founded", "Edgecipline?"]} lead={<p>More in the <Link href="/faq#who-are-the-founders">FAQ</Link>.</p>}>
        <dl className={s.plainList}>
          {founderFaq.map((q) => (
            <div key={q.id} data-anim="rise" style={{ marginBottom: 20 }}>
              <dt><strong>{q.q}</strong></dt>
              <dd>{q.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="company" n="04" tone="paper" layout="split" label="The company" title={["What they are", "building."]}>
        <ul className={s.plainList}>
          <li data-anim="rise"><strong>What Edgecipline is</strong> — <Link href="/about">About Edgecipline</Link>: the problem, mission and principles.</li>
          <li data-anim="rise"><strong>How it works</strong> — <Link href="/how-it-works">How the Edgecipline trading journal works</Link>, from screenshot to coaching.</li>
          <li data-anim="rise"><strong>The product</strong> — <Link href="/features">Every Edgecipline feature</Link>, in six pillars.</li>
        </ul>
      </Section>

      <NextPages
        links={founders.map((f) => [f.name, f.jobTitle, founderPath(f)] as const).concat([["About Edgecipline", "The company", "/about"]])}
      />
    </SiteShell>
  );
}
