import Link from "next/link";
import { Check, Minus } from "lucide-react";

import { IndexList, NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import { EvidenceLabel } from "@/components/site/ui";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { FounderCards } from "@/components/founders/FounderCards";
import { INTRO, MISSION, PROBLEM, VISION, audience, factSheet, launchStatus, principles, voice } from "@/data/about";
import { BRAND_ETYMOLOGY, FOUNDING_YEAR, HEADQUARTERS_DISPLAY, LEGAL_NAME, ORGANIZATION_ID, PRODUCT_DEFINITION, jsonLd } from "@/data/brand";
import { FOUNDERS_PATH, FOUNDERS_STATEMENT, founderPath, founders } from "@/data/founders";
import { introFlow, isList, isNotList, missingQuestions } from "@/data/home";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/about";
const title = "About Edgecipline — Why We Built an AI Discipline Coach";
const description =
  "Why Edgecipline exists: an AI discipline coach and trading journal for retail traders, built by Edgecipline Private Limited and founded by Sourav R and Munavvir TP. The problem it solves, our mission and the principles we hold to.";

export const metadata = pageMeta({ path, title, description });

const graph = pageGraph({ path, title, description, crumb: "About", type: "AboutPage" });
// AboutPage is about the organisation defined in the root layout.
(graph["@graph"][0] as Record<string, unknown>).about = { "@id": ORGANIZATION_ID };

/**
 * "Edgecipline, answered": the six questions people (and answer engines) ask
 * most, each answered in plain words from copy already on this site. Visible
 * text only, no FAQPage markup — /faq owns that.
 */
const answers: readonly (readonly [string, React.ReactNode])[] = [
  ["What is Edgecipline?", <>{PRODUCT_DEFINITION} {BRAND_ETYMOLOGY}</>],
  [
    "Who founded Edgecipline?",
    <>
      {FOUNDERS_STATEMENT} Read the profiles of{" "}
      {founders.map((f, i) => (
        <span key={f.slug}>{i > 0 && " and "}<Link href={founderPath(f)}>{f.name}</Link></span>
      ))}
      .
    </>,
  ],
  [
    "What does Edgecipline do?",
    <>It turns a broker screenshot — or a five-tap Quick log — into one journal record that connects the trade, the trader’s psychology and their setup rules. It then shows what emotions, mistakes and broken rules cost in money, and ends every insight with one specific next action. It never gives signals, market predictions or financial advice. <Link href="/features">See every feature</Link>.</>,
  ],
  ["What problem does Edgecipline solve?", <>{INTRO} {PROBLEM.join(" ")}</>],
  ["What is Edgecipline’s mission?", <>{MISSION}</>],
  [
    "How does the Edgecipline trading journal work?",
    <>
      {introFlow.map(([name, text], i) => <span key={name}>{i > 0 && " "}<strong>{i + 1}. {name}.</strong> {text}</span>)}{" "}
      <Link href="/how-it-works">How it works, in full</Link>.
    </>,
  ],
];

export default function AboutPage() {
  return (
    <SiteShell launchCta="09">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="About Edgecipline"
        title={["Built for the trader", "behind the trades."]}
        lede={<><p>{INTRO}</p><p style={{ marginTop: 12, opacity: .8 }}>{PRODUCT_DEFINITION}</p></>}
        secondary={["How it works", "/how-it-works"]}
        chips={[LEGAL_NAME, HEADQUARTERS_DISPLAY, `Founded ${FOUNDING_YEAR}`]}
        aside={
          <div className={p.aboutStack}>
            <div className={p.missionCard}>
              <span>Our mission</span>
              <p>{MISSION}</p>
            </div>
            <div className={p.aboutRow}>
              <div className={p.visionCard}><span>Vision</span><p>{VISION}</p></div>
              <div className={p.nameCard} aria-label="How the name is made">
                <span>The name</span>
                <p><b>Edge</b> + <b>discipline</b></p>
                <strong>Edgecipline</strong>
              </div>
            </div>
            <ul className={p.factRow}>
              <li><strong>{FOUNDING_YEAR}</strong>Founded</li>
              <li><strong>2</strong>Markets: Forex + Indian F&amp;O</li>
              <li><strong>0</strong>Signals, ever</li>
            </ul>
          </div>
        }
      />

      {/* ── 02 Why it exists ───────────────────────────────────────── */}
      <Section
        id="why"
        n="02"
        tone="ink2"
        layout="split"
        label="Why it exists"
        title={["Traders know their rules.", "Few have a coach holding them to it."]}
        lead={<>{PROBLEM.map((t) => <p key={t} style={{ marginBottom: 8 }}>{t}</p>)}</>}
      >
        <p className={s.asideHead}>So the questions that matter go unanswered</p>
        <ol className={s.questions}>
          {missingQuestions.map((q, i) => <li key={q} data-anim="rise"><span>Q{i + 1}</span>{q}</li>)}
        </ol>
      </Section>

      {/* ── 03 Mission and vision ──────────────────────────────────── */}
      <section className={`${s.section} ${s.paper}`} id="mission" aria-labelledby="mission-title">
        <div className={s.wrap}>
          <EvidenceLabel n="03">Mission and vision</EvidenceLabel>
          <h2 id="mission-title" className={s.srOnly}>Mission and vision</h2>
          <div className={p.twoCol}>
            <div data-anim="rise">
              <p className={p.colHead}>Mission</p>
              <p className={`${p.quote} ${p.quoteMission}`}>{MISSION}</p>
            </div>
            <div data-anim="rise">
              <p className={p.colHead}>Vision</p>
              <p className={`${p.quote} ${p.quoteGap}`}>{VISION.replace(" for retail traders.", "")} <em>for retail traders.</em></p>
            </div>
          </div>
          <div className={s.isGrid}>
            <div>
              <p className={s.isHead}>Edgecipline is</p>
              <ul className={s.isList}>{isList.map((x) => <li key={x} data-anim="rise"><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
            </div>
            <div>
              <p className={s.isHead}>Edgecipline is not</p>
              <ul className={`${s.isList} ${s.isNot}`}>
                {isNotList.map((x) => (
                  <li key={x}><Minus size={16} aria-hidden="true" /><span className={s.strikeText}>{x}<span className={s.strike} data-anim="strike" aria-hidden="true" /></span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 Who it is for ───────────────────────────────────────── */}
      <Section id="who" n="04" label="Who it is for" title={["Built for retail traders.", "Honest about who it isn’t for."]}>
        <div className={p.twoCol}>
          <div>
            <p className={p.colHead}>Built for</p>
            <ul className={s.plainList}>
              {[...audience.primary, ...audience.secondary].map(([k, v]) => <li key={k} data-anim="rise"><strong>{k}</strong> — {v}</li>)}
            </ul>
          </div>
          <div>
            <p className={p.colHead}>Not built for</p>
            <ul className={s.plainList}>
              {audience.notFor.map((x) => <li key={x} data-anim="rise">{x}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 05 Principles ──────────────────────────────────────────── */}
      <Section
        id="principles"
        n="05"
        tone="ink2"
        layout="split"
        label="How we build"
        title={["Six product principles.", "One voice."]}
        lead={<p>The rules every feature — and every word on this site — is held to.</p>}
      >
        <IndexList items={principles} />
        <ul className={`${p.stepPoints} ${p.voiceList}`}>
          {voice.map((v) => <li key={v} data-anim="rise">{v}</li>)}
        </ul>
      </Section>

      {/* ── 06 Company ─────────────────────────────────────────────── */}
      <Section id="company" n="06" tone="paper" label="The company" title={[LEGAL_NAME, "and the people behind it."]} lead={<p>{HEADQUARTERS_DISPLAY} · Founded {FOUNDING_YEAR}. {FOUNDERS_STATEMENT}</p>}>
        <FounderCards />
        <ul className={s.plainList} style={{ marginTop: 40 }}>
          <li data-anim="rise" id="name"><strong>The name</strong> — {BRAND_ETYMOLOGY}</li>
          <li data-anim="rise"><strong>Founders</strong> — <Link href={FOUNDERS_PATH}>Meet the founders of Edgecipline</Link>.</li>
        </ul>
        <p className={p.note} data-anim="rise">
          <strong>{launchStatus.eyebrow}.</strong> {launchStatus.body}
        </p>
        <p className={s.fine}>Questions? <Link href="/contact">Contact us</Link>.</p>
      </Section>

      {/* ── 07 Plain answers ────────────────────────────────────────── */}
      <Section id="answers" n="07" layout="split" label="In plain words" title={["Edgecipline,", "answered."]} lead={<p>Six questions, answered from what is documented on this site.</p>}>
        <div>
          {answers.map(([q, a]) => (
            <div key={q} data-anim="rise" style={{ paddingBlock: 18, borderTop: "1px solid var(--line)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700 }}>{q}</h3>
              <p style={{ marginTop: 8, color: "var(--muted)" }}>{a}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Fact sheet: one quotable summary for people, search and AI ── */}
      <Section
        id="facts"
        n="08"
        tone="ink2"
        label="Edgecipline at a glance"
        title={["Edgecipline,", "in fifteen facts."]}
        lead={<p>The short version, in one place. Every line is documented elsewhere on this site.</p>}
      >
        <dl className={p.factTable}>
          {factSheet.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </Section>

      <NextPages
        links={[
          ["How It Works", "The product, end to end", "/how-it-works"],
          ["Features", "Every capability", "/features"],
          ["Contact", "Talk to the team", "/contact"],
        ]}
      />
    </SiteShell>
  );
}
