import Link from "next/link";

import { NextPages, PageHero, Section } from "@/components/site/blocks";
import { PlanCards } from "@/components/site/PlanCards";
import { PlanPicker } from "@/components/site/PlanPicker";
import { SiteShell } from "@/components/site/SiteShell";
import { EvidenceLabel } from "@/components/site/ui";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { absoluteUrl, jsonLd } from "@/data/brand";
import { PLAN_QUALITY_NOTE, PRICING_FOOTNOTE, billing, compareRows, lifecycle, pricingFaqs } from "@/data/pricing";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/pricing";
const title = "Pricing — AI Discipline Coach: Free, Starter, Pro, Elite | Edgecipline";
const description =
  "Edgecipline pricing: Free for life (no cap on logging, 10 AI screenshot reads a month, 5 AI Coach questions a week, a free Leak Scan), Starter ₹349, Pro ₹699 and Elite ₹999 for 30 days. Plans become available at public launch.";

export const metadata = pageMeta({ path, title, description });

const graph = pageGraph({
  path,
  title,
  description,
  crumb: "Pricing",
  extra: [
    {
      "@type": "FAQPage",
      "@id": `${absoluteUrl(path)}#faq`,
      mainEntity: pricingFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
});

export default function PricingPage() {
  return (
    <SiteShell launchCta="06">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="Pricing"
        title={["Start free.", "Upgrade when your coach earns it."]}
        lede={
          <p>
            Free is free for life, and logging a trade is never paywalled. Starter, Pro and Elite add more coaching — more AI reads and questions, deeper leak reports and a monthly review. {PLAN_QUALITY_NOTE}
          </p>
        }
        secondary={["Compare plans", "#compare"]}
        chips={["Prices in INR", "Plans available at public launch"]}
        aside={<PlanPicker />}
      />

      {/* ── 02 Plans ───────────────────────────────────────────────── */}
      <section className={`${s.section} ${s.ink2}`} id="plans" aria-labelledby="plans-title">
        <div className={s.wrap}>
          <EvidenceLabel n="02">Plans</EvidenceLabel>
          <h2 id="plans-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">Four plans. <em>One coach, more depth.</em></h2>
          <PlanCards cta />
          <p className={s.fine}>{PRICING_FOOTNOTE}</p>
        </div>
      </section>

      {/* ── 03 Compare ─────────────────────────────────────────────── */}
      <Section id="compare" n="03" label="Compare all features" title={["What each plan includes,", "line by line."]}>
        <div className={p.tableWrap}>
          <table className={`${p.table} ${p.tablePlans}`}>
            <caption className={s.srOnly}>Free, Starter, Pro and Elite compared</caption>
            <thead><tr><th scope="col">Capability</th><th scope="col">Free</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Elite</th></tr></thead>
            <tbody>
              {compareRows.map(([k, free, starter, pro, elite]) => (
                <tr key={k}><th scope="row">{k}</th><td>{free}</td><td>{starter}</td><td style={{ color: "var(--text)" }}>{pro}</td><td>{elite}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.fine}>Not sure what emotional trades might be costing you? Try the <Link href="/#calculator">mistake cost calculator</Link> — it uses only your own estimates.</p>
      </Section>

      {/* ── 04 Billing ─────────────────────────────────────────────── */}
      <Section id="billing" n="04" tone="paper" label="Billing and subscriptions" title={["Pay where you use it.", "One plan everywhere."]}>
        <ol className={s.outcomes}>
          {billing.map((b, i) => (
            <li key={b.where} data-anim="rise">
              <span>{String(i + 1).padStart(2, "0")} · {b.system}</span>
              <h3>{b.where}</h3>
              <p>{b.detail}</p>
            </li>
          ))}
          <li data-anim="rise">
            <span>04 · Your data</span>
            <h3>Always yours</h3>
            <p>Upgrading, downgrading or letting a plan end never deletes a trade.</p>
          </li>
        </ol>
        <ul className={p.stepPoints} style={{ marginTop: 40 }}>
          {lifecycle.map(([k, v]) => <li key={k} data-anim="rise"><strong>{k}.</strong> {v}</li>)}
        </ul>
      </Section>

      {/* ── 05 FAQ ─────────────────────────────────────────────────── */}
      <Section
        id="faq"
        n="05"
        tone="ink2"
        layout="split"
        label="Pricing questions"
        title={["Plans,", "answered plainly."]}
        lead={<p>More in the <Link href="/faq">full FAQ</Link>.</p>}
      >
        <div className={s.faq}>
          {pricingFaqs.map((f) => (
            <details key={f.q} data-anim="rise">
              <summary>{f.q}<span aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <NextPages
        links={[
          ["Features", "What each plan unlocks", "/features"],
          ["FAQ", "Everything else", "/faq"],
          ["Contact", "Talk to the team", "/contact"],
        ]}
      />
    </SiteShell>
  );
}
