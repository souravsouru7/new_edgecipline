import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProductTour } from "@/components/home/ProductTour";
import { ChapterHead, FeatureBlock, IndexList, NextPages, PageHero, PageIndex, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import { ScreenSlot } from "@/components/site/ui";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { BRAND_NAME, SOFTWARE_ID, absoluteUrl, jsonLd } from "@/data/brand";
import { featurePillars, features, supportingCapabilities } from "@/data/features";
import { hero } from "@/data/home";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/features";
const title = "Features — AI Trading Journal & Discipline Coach | Edgecipline";
const description =
  "Every Edgecipline feature explained: screenshot-to-journal, setups and checklists, performance analytics, psychology cost, AI Coach, Trading DNA, missions and streaks — what each does, how it works and how it helps.";

export const metadata = pageMeta({ path, title, description });

/**
 * Coined product concepts get a DefinedTermSet so an answer engine can tell a
 * defined term from a marketing phrase. Each points at its feature block.
 */
const GLOSSARY_IDS = ["trading-dna", "psychology-cost", "self-awareness"] as const;
const allFeatures = featurePillars.flatMap((pl) => pl.features);
const glossary = GLOSSARY_IDS.map((id) => {
  const f = allFeatures.find((x) => x.id === id);
  if (!f) throw new Error(`Glossary term "${id}" is not a known feature id.`);
  return {
    "@type": "DefinedTerm",
    "@id": `${absoluteUrl(path)}#term-${f.id}`,
    name: f.name,
    description: f.what,
    url: `${absoluteUrl(path)}#${f.id}`,
    inDefinedTermSet: `${absoluteUrl(path)}#glossary`,
  };
});

const graph = pageGraph({
  path,
  title,
  description,
  crumb: "Features",
  extra: [
    {
      "@type": "ItemList",
      "@id": `${absoluteUrl(path)}#features`,
      name: `${BRAND_NAME} features`,
      about: { "@id": SOFTWARE_ID },
      numberOfItems: features.length,
      itemListElement: features.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: f.title,
        description: f.tagline,
        url: `${absoluteUrl(path)}#${f.id}`,
      })),
    },
    { "@type": "DefinedTermSet", "@id": `${absoluteUrl(path)}#glossary`, name: `${BRAND_NAME} glossary`, hasDefinedTerm: glossary },
  ],
});

export default function FeaturesPage() {
  return (
    <SiteShell launchCta="05">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="Features"
        title={["Every feature,", "explained plainly."]}
        lede={
          <p>
            Edgecipline turns broker screenshots into a structured trading journal, then uses your own recorded data to show what is working, what is costing you and what to work on next. Here is every current capability — what it does, how it works, the problem it addresses and how it helps.
          </p>
        }
        secondary={["See how it works", "/how-it-works"]}
        chips={[`${allFeatures.length} capabilities`, "6 pillars", "Forex", "Indian stocks & F&O"]}
        aside={<ScreenSlot screen={hero.screen} name="Dashboard" sizes="(max-width: 1080px) 100vw, 640px" priority />}
      />

      {/* ── 02 Six pillars ─────────────────────────────────────────── */}
      <section className={`${s.section} ${s.ink2}`} id="pillars" aria-label="Six product pillars">
        <div className={s.wrap}>
          <div className={s.pillarLayout}>
            <PageIndex
              label="Product pillars"
              items={featurePillars.map((pl) => ({ id: pl.id, letter: pl.letter, name: pl.name }))}
              footer={<Link className={s.textLink} href="/how-it-works">The full workflow <ArrowUpRight size={14} aria-hidden="true" /></Link>}
            />
            <div>
              {featurePillars.map((pl) => (
                <article key={pl.id} id={pl.id} className={`${p.pillar} ${s.chapter}`} aria-labelledby={`${pl.id}-title`} data-anim="chapter">
                  <ChapterHead id={`${pl.id}-title`} letter={pl.letter} icon={pl.icon} title={pl.name} promise={pl.promise} />
                  <dl className={p.pillarIntro}>
                    <div data-anim="rise"><dt>In short</dt><dd>{pl.what}</dd></div>
                    <div data-anim="rise"><dt>How</dt><dd>{pl.how}</dd></div>
                    <div data-anim="rise"><dt>Why it matters</dt><dd>{pl.why}</dd></div>
                  </dl>
                  {pl.features.map((f, i) => <FeatureBlock key={f.id} feature={f} index={i} />)}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 Tour ─────────────────────────────────────────────────── */}
      <Section
        id="tour"
        n="03"
        label="Interactive product tour"
        title={["Walk through the app.", "Journal to Trading DNA."]}
        lead={<p>Real screens from the Edgecipline app, in its own light appearance.</p>}
      >
        <div data-anim="rise"><ProductTour /></div>
      </Section>

      {/* ── 04 Supporting ───────────────────────────────────────────── */}
      <Section
        id="supporting"
        n="04"
        tone="paper"
        label="Supporting capabilities"
        title={["The parts that keep", "the product usable."]}
        lead={<p>Not the main story — but present in the app on web, Android and iOS.</p>}
      >
        <IndexList items={supportingCapabilities} />
        <p className={s.fine}>
          Analytics and coaching are educational and based on your own recorded data. Insights depend on having enough recorded trades — locked modules say how much more they need. See <Link href="/pricing">pricing</Link> for Free and Pro limits.
        </p>
      </Section>

      <NextPages
        links={[
          ["How It Works", "The workflow, step by step", "/how-it-works"],
          ["Indian Markets", "Stocks, F&O, CE/PE, STT", "/indian-markets"],
          ["Pricing", "Free and Pro", "/pricing"],
        ]}
      />
    </SiteShell>
  );
}
