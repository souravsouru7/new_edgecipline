import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

import { type MarketData, separation } from "@/data/markets";
import { IndexList, NextPages, PageHero, RecordCard, Section } from "./blocks";
import { SiteShell } from "./SiteShell";
import p from "./pages.module.css";
import s from "./site.module.css";

/** Shared template for /forex and /indian-markets (Blueprint §7). */
export function MarketPage({ market, graph }: { market: MarketData; graph: string }) {
  return (
    <SiteShell launchCta="07">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />

      <PageHero
        label={market.hero.label}
        title={market.hero.title}
        lede={<p>{market.hero.lede}</p>}
        secondary={["How it works", "/how-it-works"]}
        chips={market.hero.chips}
        aside={<RecordCard {...market.record} />}
      />

      {/* ── 02 Sources ─────────────────────────────────────────────── */}
      <Section id="capture" n="02" tone="ink2" layout="split" label="Capture" title={market.sources.title} lead={<p>{market.sources.lead}</p>}>
        <ul className={p.chips} aria-label="Supported sources">
          {market.sources.items.map((it) => <li key={it} data-anim="rise">{it}</li>)}
        </ul>
        <div className={p.note} data-anim="rise">
          <Info size={18} aria-hidden="true" />
          <div><strong>Screenshot upload, not broker sync</strong><p>{market.sources.note}</p></div>
        </div>
      </Section>

      {/* ── 03 Fields ──────────────────────────────────────────────── */}
      <Section id="fields" n="03" tone="paper" label="Trade fields" title={market.fields.title} lead={<p>{market.fields.lead}</p>}>
        <div className={p.tableWrap}>
          <table className={`${p.table} ${p.paperTable}`}>
            <caption className={s.srOnly}>{market.name} trade fields</caption>
            <thead><tr><th scope="col">Field</th><th scope="col">Why it is recorded</th></tr></thead>
            <tbody>
              {market.fields.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ── 04 Analysis ────────────────────────────────────────────── */}
      <Section id="analysis" n="04" label="Analytics" title={market.analysis.title} lead={<p>{market.analysis.lead}</p>}>
        <IndexList items={market.analysis.items} cols={3} />
      </Section>

      {/* ── 05 Process + coaching ──────────────────────────────────── */}
      <Section id="coaching" n="05" tone="ink2" label="Discipline and coaching" title={market.process.title} lead={<p>{market.process.lead}</p>}>
        <IndexList items={market.process.items} cols={3} />
        <p className={s.fine}>Insights depend on having enough recorded trades; locked modules say how much more they need. Coaching is educational — no signals, predictions or financial advice.</p>
      </Section>

      {/* ── 06 Separation ──────────────────────────────────────────── */}
      <Section id="separate" n="06" layout="split" label="One app, two markets" title={["Forex and Indian data", "never mix."]} lead={<p>{market.other.note} <Link href={market.other.href}>{market.other.name} <ArrowRight size={13} aria-hidden="true" style={{ verticalAlign: "-2px" }} /></Link></p>}>
        <ul className={s.plainList}>
          {separation.map(([name, text]) => <li key={name} data-anim="rise"><strong>{name}</strong> — {text}</li>)}
        </ul>
      </Section>

      <NextPages
        links={[
          [market.other.name, "The other market", market.other.href],
          ["Features", "Every capability", "/features"],
          ["Pricing", "Free, Starter, Pro and Elite", "/pricing"],
        ]}
      />
    </SiteShell>
  );
}
