import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { BehaviourTrace } from "@/components/home/diagrams";
import { IndexList, NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import { ScreenSlot } from "@/components/site/ui";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { BRAND_NAME, absoluteUrl, jsonLd } from "@/data/brand";
import { routine } from "@/data/home";
import { dailyLoop, honesty, reviewFacts, steps, unlocks, weeklyLoop, type Step } from "@/data/how-it-works";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/how-it-works";
const title = "How It Works — From Broker Screenshot to Coaching | Edgecipline";
const description =
  "How Edgecipline works, step by step: upload a broker screenshot or enter a trade, review the extracted fields, save a structured trade with psychology, analyse your patterns, ask the AI Coach and improve with missions, checklists and reflection.";

export const metadata = pageMeta({ path, title, description });

const graph = pageGraph({
  path,
  title,
  description,
  crumb: "How It Works",
  extra: [
    {
      "@type": "HowTo",
      "@id": `${absoluteUrl(path)}#workflow`,
      name: `How ${BRAND_NAME} works`,
      description: "From a broker screenshot or manual entry to a structured trade, analytics, coaching and improvement routines.",
      inLanguage: "en-IN",
      step: steps.map((st, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: st.title,
        text: st.text,
        url: `${absoluteUrl(path)}#step-${st.id}`,
      })),
    },
  ],
});

function ReviewCard() {
  return (
    <figure className={p.recordCard} aria-label="What the review step shows">
      <p className={s.recordHead}><span>Review before save</span><span>What you see before saving</span></p>
      <dl>
        {reviewFacts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <figcaption className={p.recordFoot}><span className={p.recordNote}>From the screenshot-upload flow</span></figcaption>
    </figure>
  );
}

function RoutineCard() {
  return (
    <div className={p.recordCard}>
      <p className={s.recordHead}><span>Your routine</span><span>Daily and weekly loop</span></p>
      <ol className={s.routine} style={{ marginTop: 16 }}>
        {routine.map(([time, name, text]) => (
          <li key={name}><span className={s.routineTime}>{time}</span><strong>{name}</strong><span>{text}</span></li>
        ))}
      </ol>
    </div>
  );
}

function StepVisual({ step }: { step: Step }) {
  if (step.visual === "record") return <ReviewCard />;
  if (step.visual === "routine") return <RoutineCard />;
  return <ScreenSlot screen={step.screen} name={step.name} sizes="(max-width: 900px) 100vw, 700px" />;
}

export default function HowItWorksPage() {
  return (
    <SiteShell launchCta="06">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="How it works"
        title={["From one screenshot", "to next week’s plan."]}
        lede={
          <p>
            Edgecipline removes the friction from journaling, then turns the journal into coaching about your behaviour — never predictions about the market. Six steps, end to end.
          </p>
        }
        wedge="Just screenshot your broker. Review it. Save a structured trade."
        secondary={["Every feature", "/features"]}
        aside={
          <div className={s.trace} style={{ padding: 24 }}>
            <p className={s.recordHead}><span>Behaviour trace</span><span>A journal becomes a pattern</span></p>
            <BehaviourTrace />
            <p className={s.traceFoot}>Not a signal. Evidence from your own journal.</p>
          </div>
        }
      />

      {/* ── 02 The workflow ─────────────────────────────────────────── */}
      <section className={`${s.section} ${s.ink2}`} id="workflow" aria-labelledby="workflow-title">
        <div className={s.wrap}>
          <p className={s.label} data-anim="label"><span className={s.labelNum}>§02</span><span className={s.labelRule} aria-hidden="true" /><span>The workflow</span></p>
          <h2 id="workflow-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">Capture, review, save, analyse, coach, <em>improve.</em></h2>
          <ol className={p.pipeline}>
            {steps.map((st, i) => (
              <li key={st.id} id={`step-${st.id}`} className={p.step}>
                <div data-anim="rise">
                  <span className={p.stepNo}>Step {String(i + 1).padStart(2, "0")} · {st.name}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  <ul className={p.stepPoints}>
                    {st.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
                <div className={p.stepVisual} data-anim="rise"><StepVisual step={st} /></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 03 Daily and weekly loop ────────────────────────────────── */}
      <Section
        id="routine"
        n="03"
        label="The daily and weekly loop"
        title={["A routine small enough", "to keep."]}
        lead={<p>Review is easier to sustain as a light, regular habit than as an occasional deep dive. These are the loops the app is built around.</p>}
      >
        <div className={p.twoCol}>
          <div>
            <p className={p.colHead}>Every trading day</p>
            <ol className={s.routine} style={{ marginTop: 24 }}>
              {dailyLoop.map(([time, name, text]) => (
                <li key={name} data-anim="rise"><span className={s.routineTime}>{time}</span><strong>{name}</strong><span>{text}</span></li>
              ))}
            </ol>
          </div>
          <div>
            <p className={p.colHead}>Every week</p>
            <IndexList items={weeklyLoop} cols={2} />
          </div>
        </div>
      </Section>

      {/* ── 04 Unlocks ──────────────────────────────────────────────── */}
      <Section
        id="unlocks"
        n="04"
        tone="paper"
        label="Insights unlock with data"
        title={["No guessing.", "Insights appear when your data can support them."]}
        lead={<p>Edgecipline shows an insight only when enough data exists. Until then, each module shows a locked state that says what it still needs. The thresholds are approximate.</p>}
      >
        <div className={p.tableWrap}>
          <table className={`${p.table} ${p.paperTable}`}>
            <caption className={s.srOnly}>Intelligence Hub unlock thresholds</caption>
            <thead><tr><th scope="col">Question</th><th scope="col">Built from</th><th scope="col">Unlocks at</th></tr></thead>
            <tbody>
              {unlocks.map(([q, engine, at]) => (
                <tr key={q}><th scope="row">{q}</th><td>{engine}</td><td><code>{at}</code></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.fine}>Pattern confidence also grows with sample size: groups with fewer than five trades are hidden rather than reported.</p>
      </Section>

      {/* ── 05 Honest by design ─────────────────────────────────────── */}
      <Section
        id="honest"
        n="05"
        layout="split"
        label="Honest by design"
        title={["When something fails,", "you are not charged for it."]}
        lead={<p>Failures say what went wrong, never cost you quota, and always offer a retry.</p>}
        aside={<ShieldCheck size={40} aria-hidden="true" style={{ marginTop: 32, color: "var(--green)" }} />}
      >
        <ul className={s.plainList}>
          {honesty.map(([name, text]) => <li key={name} data-anim="rise"><strong>{name}</strong> — {text}</li>)}
        </ul>
        <p className={p.note} data-anim="rise" style={{ display: "block" }}>
          Edgecipline does not connect to your broker account. Trades come only from screenshots you upload or entries you type. See <Link href="/privacy" style={{ color: "var(--green)" }}>the Privacy Policy</Link>.
        </p>
      </Section>

      <NextPages
        links={[
          ["Features", "Every capability in detail", "/features"],
          ["Forex", "MT4, MT5, cTrader", "/forex"],
          ["Indian Markets", "Stocks and F&O", "/indian-markets"],
        ]}
      />
    </SiteShell>
  );
}
