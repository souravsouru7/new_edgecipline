import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import { EvidenceLabel } from "@/components/site/ui";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { absoluteUrl, jsonLd } from "@/data/brand";
import { PRICING_FOOTNOTE, billing, compareRows, freePlan, lifecycle, pricingFaqs, proLines, proPlans } from "@/data/pricing";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/pricing";
const title = "Pricing — Free Plan and Pro from ₹349 | Edgecipline";
const description =
  "Edgecipline pricing: a Free plan for life (2 Forex + 2 Indian trades, 5 AI Coach questions a week) and Pro at ₹349 for 1 month, ₹899 for 3 months or ₹1,499 for 6 months. Plans become available at public launch.";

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
        title={["Start free.", "Upgrade when the journal earns it."]}
        lede={
          <p>
            The Free plan is free for life — no trial clock. Pro removes the trade limit and the weekly coach quota. Every plan includes the full analytics on your own trades.
          </p>
        }
        secondary={["Compare plans", "#compare"]}
        chips={["Prices in INR", "Plans available at public launch"]}
      />

      {/* ── 02 Plans ───────────────────────────────────────────────── */}
      <section className={`${s.section} ${s.ink2}`} id="plans" aria-labelledby="plans-title">
        <div className={s.wrap}>
          <EvidenceLabel n="02">Plans</EvidenceLabel>
          <h2 id="plans-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">Two plans. <em>No hidden tiers.</em></h2>
          <div className={s.priceGrid}>
            <article className={s.plan} aria-labelledby="plan-free" data-anim="rise">
              <p className={s.planName} id="plan-free">{freePlan.name}</p>
              <p className={s.planPrice}>{freePlan.price}<span>{freePlan.term}</span></p>
              <ul>{freePlan.lines.map((l) => <li key={l}><Check size={14} aria-hidden="true" />{l}</li>)}</ul>
            </article>
            <article className={`${s.plan} ${s.planPro}`} aria-labelledby="plan-pro" data-anim="rise">
              <p className={s.planName} id="plan-pro">Pro</p>
              <table className={s.terms}>
                <caption className={s.srOnly}>Pro plan terms</caption>
                <thead><tr><th scope="col">Term</th><th scope="col">Price</th><th scope="col">Works out to</th></tr></thead>
                <tbody>
                  {proPlans.map((pl) => (
                    <tr key={pl.term}><th scope="row">{pl.term} <span style={{ color: "var(--muted)", fontSize: 12 }}>· {pl.days} days</span></th><td>{pl.price}</td><td>{pl.perMonth}</td></tr>
                  ))}
                </tbody>
              </table>
              <ul>
                {proLines.map((l) => <li key={l}><Check size={14} aria-hidden="true" />{l}</li>)}
                <li><Check size={14} aria-hidden="true" />Pro-only missions</li>
                <li><Check size={14} aria-hidden="true" />Everything in Free</li>
              </ul>
              <a className={s.btn} href="#waitlist" style={{ marginTop: 20, width: "100%" }}>Get notified at launch <ArrowRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
          <p className={s.fine}>{PRICING_FOOTNOTE}</p>
        </div>
      </section>

      {/* ── 03 Compare ─────────────────────────────────────────────── */}
      <Section id="compare" n="03" label="Free vs Pro" title={["What each plan includes,", "line by line."]}>
        <div className={p.tableWrap}>
          <table className={p.table}>
            <caption className={s.srOnly}>Free and Pro compared</caption>
            <thead><tr><th scope="col">Capability</th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead>
            <tbody>
              {compareRows.map(([k, free, pro]) => (
                <tr key={k}><th scope="row">{k}</th><td>{free}</td><td style={{ color: "var(--text)" }}>{pro}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.fine}>Not sure what emotional trades might be costing you? Try the <Link href="/#calculator">mistake cost calculator</Link> — it uses only your own estimates.</p>
      </Section>

      {/* ── 04 Billing ─────────────────────────────────────────────── */}
      <Section id="billing" n="04" tone="paper" label="Billing and subscriptions" title={["Pay where you use it.", "One Pro status everywhere."]}>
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
            <p>Upgrading or letting Pro end never deletes a trade.</p>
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
          ["Features", "What Pro unlocks more of", "/features"],
          ["FAQ", "Everything else", "/faq"],
          ["Contact", "Talk to the team", "/contact"],
        ]}
      />
    </SiteShell>
  );
}
