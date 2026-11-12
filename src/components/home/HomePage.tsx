import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";

import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { LAUNCH_STATUS } from "@/data/brand";
import {
  freePlan, hero, homeFaq, introFlow, isList, isNotList, missingQuestions, outcomes, pillars,
  proLines, proPlans, reality, routine, tourStops, workflowNotes, workflowScreens, workflowSteps,
  type Pillar, type Screen,
} from "@/data/home";
import { Assessment } from "./Assessment";
import { BehaviourTrace, FourDimensions } from "./diagrams";
import { bricolage, instrument, jakarta, jetbrains } from "./fonts";
import { HomeFooter } from "./HomeFooter";
import { HomeHeader } from "./HomeHeader";
import { HeroDevice } from "./HeroDevice";
import { HomeMotion } from "./HomeMotion";
import { HomeOpener } from "./HomeOpener";
import { Marquee } from "./Marquee";
import { MistakeCalculator } from "./MistakeCalculator";
import { ProductTour } from "./ProductTour";
import { DemoTag, EvidenceLabel, FeatureIcon, ScreenSlot } from "./ui";
import "./home-global.css";
import s from "./home.module.css";

const ROOT_ID = "home-root";

/** Asset pack's behaviour/review map, as HTML bars so it reads at any width. */
const COST_MAP = [["FOMO", 61], ["Revenge", 81], ["Fear", 46], ["Greed", 68], ["Broken rules", 89]] as const;

/** Real screens the hero laptop moves through after the dashboard. */
const HERO_CYCLE: Screen[] = [
  pillars.find((p) => p.id === "coaching")?.screen,
  tourStops.find((t) => t.id === "analytics")?.screen,
  tourStops.find((t) => t.id === "dna")?.screen,
].filter((x): x is Screen => !!x);

const HERO_RECORD = [
  ["Instrument", "EURUSD"], ["Session", "London"], ["Setup", "Pullback"],
  ["Entry basis", "Plan"], ["Mood", "Calm · 4/5"], ["Rules followed", "4 / 5"],
] as const;

function PillarBody({ pillar }: { pillar: Pillar }) {
  switch (pillar.id) {
    case "capture":
      return (
        <table className={s.ledger}>
          <caption className={s.srOnly}>Capture features</caption>
          <tbody>
            {pillar.features.map(([name, text], i) => (
              <tr key={name} data-anim="rise">
                <th scope="row"><span className={s.ledgerNo}>{String(i + 1).padStart(2, "0")}</span>{name}</th>
                <td>{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "process":
      return (
        <div className={s.specimen} data-anim="rise">
          <p className={s.specimenHead}><span>Pre-trade checklist</span><span>Specimen</span></p>
          <ul>
            {pillar.features.map(([name, text]) => (
              <li key={name}>
                <span className={s.tick} aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
                <div><strong>{name}</strong><span>{text}</span></div>
              </li>
            ))}
          </ul>
        </div>
      );
    case "psychology":
      return (
        <div className={s.psyGrid}>
          <figure className={s.costMap} data-anim="bars">
            <figcaption>
              <span>Behaviour / review map</span>
              <DemoTag>Illustrative shape — not real data</DemoTag>
            </figcaption>
            {COST_MAP.map(([label, pct]) => (
              <div key={label} className={s.costRow}>
                <span>{label}</span>
                <span className={s.costTrack}>
                  <span className={s.costBar} data-bar="" style={{ "--w": `${pct}%` } as React.CSSProperties} />
                </span>
              </div>
            ))}
          </figure>
          <ul className={s.plainList}>
            {pillar.features.map(([name, text]) => <li key={name} data-anim="rise"><strong>{name}</strong> — {text}</li>)}
          </ul>
        </div>
      );
    case "coaching": {
      const [hub, ...rest] = pillar.features;
      return (
        <div className={s.coachGrid}>
          <div className={s.hub} data-anim="rise">
            <p className={s.hubHead}>{hub[0]} — five questions</p>
            <ol>
              {hub[1].split("? ").map((q) => <li key={q}>{q.replace(/\?$/, "")}?</li>)}
            </ol>
          </div>
          <ul className={s.plainList}>
            {rest.map(([name, text]) => <li key={name} data-anim="rise"><strong>{name}</strong> — {text}</li>)}
          </ul>
        </div>
      );
    }
    case "discipline":
      return (
        <div className={s.routineGrid}>
          <ol className={s.routine}>
            {routine.map(([time, name, text]) => (
              <li key={name} data-anim="rise"><span className={s.routineTime}>{time}</span><strong>{name}</strong><span>{text}</span></li>
            ))}
          </ol>
          <ul className={s.plainList}>
            {pillar.features.map(([name, text]) => <li key={name} data-anim="rise"><strong>{name}</strong> — {text}</li>)}
          </ul>
        </div>
      );
    default:
      return (
        <ol className={s.indexGrid}>
          {pillar.features.map(([name, text], i) => (
            <li key={name} data-anim="rise"><span>{String(i + 1).padStart(2, "0")}</span><strong>{name}</strong><p>{text}</p></li>
          ))}
        </ol>
      );
  }
}

export function HomePage() {
  const fontVars = [bricolage.variable, instrument.variable, jakarta.variable, jetbrains.variable].join(" ");
  return (
    <div id={ROOT_ID} className={`home-page ${s.root} ${fontVars}`}>
      <HomeOpener />
      <HomeMotion rootId={ROOT_ID} />
      <a className={s.skip} href="#main">Skip to content</a>
      <HomeHeader />

      <main id="main">
        {/* ── 01 Hero ─────────────────────────────────────────────── */}
        <section className={s.hero} id="top" aria-labelledby="hero-title">
          <div className={s.heroTextureWrap} data-anim="hero-texture" aria-hidden="true">
            <Image className={s.heroTexture} src="/home/hero_editorial_trace_4k.png" alt="" fill sizes="100vw" quality={60} priority />
          </div>
          <div className={`${s.wrap} ${s.heroTop}`}>
            <div className={s.heroCopy}>
              <p className={s.kicker} data-anim="hero-fade"><span className={s.pulse} aria-hidden="true" />{hero.kicker}</p>
              <h1 id="hero-title" className={s.heroTitle} data-anim="hero-title">
                {hero.title[0]} <em>{hero.title[1]}</em>
              </h1>
              <p className={s.heroLede} data-anim="hero-fade">{hero.definition}</p>
              <p className={s.heroWedge} data-anim="hero-fade"><span aria-hidden="true">→</span> {hero.wedge}</p>
              <div className={s.ctaRow} data-anim="hero-fade">
                <a className={s.btn} href="#waitlist" data-magnetic="">Get Launch Updates <ArrowRight size={18} aria-hidden="true" /></a>
                <a className={s.btnGhost} href="#how-it-works">See how it works <ArrowDown size={18} aria-hidden="true" /></a>
              </div>
              <ul className={s.marketChips} aria-label="Supported markets" data-anim="hero-fade">
                {hero.markets.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
            <div className={s.heroDevice}>
              <HeroDevice screen={hero.screen} cycle={HERO_CYCLE} mobileScreen={hero.mobileScreen} />
            </div>
          </div>

          <div className={`${s.wrap} ${s.heroEvidence}`}>
            <div className={s.heroPlate} data-anim="plate" aria-label="Illustration: a trade record becoming a behaviour trace" role="group">
              <div className={s.record}>
                <p className={s.recordHead}><span>Trade record / 0148</span><span>Execution → context → outcome</span></p>
                <dl>
                  {HERO_RECORD.map(([k, v], i) => (
                    <div key={k} style={{ "--i": i } as React.CSSProperties}><dt>{k}</dt><dd data-anim="scramble">{v}</dd></div>
                  ))}
                </dl>
              </div>
              <div className={s.trace}>
                <p className={s.recordHead}><span>Behaviour trace</span><span>A journal becomes a pattern</span></p>
                <BehaviourTrace />
                <p className={s.traceFoot}>Not a signal. Evidence from your own journal.</p>
              </div>
              <DemoTag>Illustrative record — not real trade data</DemoTag>
            </div>
          </div>
        </section>

        <Marquee />

        {/* ── 02 Reality ──────────────────────────────────────────── */}
        <section className={`${s.section} ${s.reality}`} id="reality" aria-labelledby="reality-title">
          <div className={`${s.wrap} ${s.split}`}>
            <div className={`${s.splitHead} ${s.stickyHead}`}>
              <EvidenceLabel n="02">The reality of retail trading</EvidenceLabel>
              <h2 id="reality-title" className={s.h2} data-anim="words">Most traders know they should journal. <em>Few manage to keep doing it.</em></h2>
              <p className={s.margin}>Field notes, not judgement. A broken streak or a losing day is information — and information is what a journal is for.</p>
            </div>
            <ol className={s.notes}>
              {reality.map((note, i) => (
                <li key={note.title} data-anim="rise">
                  <span className={s.noteNo}>Obs. {String(i + 1).padStart(2, "0")}</span>
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 03 Missing piece ────────────────────────────────────── */}
        <section className={`${s.section} ${s.ink2} ${s.missing}`} id="missing-piece" aria-labelledby="missing-title" data-anim="missing">
          <div className={s.wrap}>
            <EvidenceLabel n="03">The missing piece</EvidenceLabel>
            <h2 id="missing-title" className={`${s.h2} ${s.h2Wide}`}>Records rarely connect execution, psychology, setup rules and P&amp;L. <em>So the pattern stays invisible.</em></h2>
            <div className={s.missingGrid} data-anim="missing-grid">
              <FourDimensions />
              <aside className={s.questions} aria-labelledby="questions-title">
                <p id="questions-title" className={s.asideHead}>Questions a disconnected journal can’t answer</p>
                <ol>
                  {missingQuestions.map((q, i) => <li key={q} data-q=""><span>Q{i + 1}</span>{q}</li>)}
                </ol>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 04 Introducing ──────────────────────────────────────── */}
        <section className={`${s.section} ${s.paper}`} id="introducing" aria-labelledby="intro-title">
          <div className={s.wrap}>
            <EvidenceLabel n="04">Introducing Edgecipline</EvidenceLabel>
            <div className={s.introHead}>
              <h2 id="intro-title" className={s.statement} data-anim="rise-title">An <em>AI Discipline Coach</em> — not a signals or prediction app.</h2>
              <Image className={s.gif} src="/home/behaviour_trace_reveal.gif" alt="" width={360} height={203} unoptimized />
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
                    <li key={x}>
                      <Minus size={16} aria-hidden="true" />
                      <span className={s.strikeText}>{x}<span className={s.strike} data-anim="strike" aria-hidden="true" /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ol className={s.flow}>
              {introFlow.map(([name, text], i) => (
                <li key={name} data-anim="rise">
                  <span className={s.flowNo}>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{name}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 05 Screenshot-to-journal ────────────────────────────── */}
        <section className={`${s.section} ${s.hSection}`} id="how-it-works" aria-labelledby="workflow-title" data-anim="hpin">
          <div className={s.wrap}>
            <EvidenceLabel n="05">Screenshot-to-journal</EvidenceLabel>
            <h2 id="workflow-title" className={`${s.h2} ${s.h2Wide}`}>Just screenshot your broker. <em>Review it. Save a structured trade.</em></h2>
            <div className={s.hViewport}>
              <div className={s.hTrack} data-anim="htrack">
                <ol className={s.workflow}>
                  {workflowSteps.map((step, i) => (
                    <li key={step.title} data-step="">
                      <span className={s.wfNo}>{String(i + 1).padStart(2, "0")}</span>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
                <div className={s.wfScreens}>
                  <ScreenSlot screen={workflowScreens.upload} name="Screenshot upload" ratio="19 / 7" sizes="(max-width: 900px) 100vw, 760px" />
                  <ScreenSlot screen={workflowScreens.review} name="Review before save — extracted fields with confidence" ratio="19 / 7" sizes="(max-width: 900px) 100vw, 760px" />
                </div>
              </div>
            </div>
            <div className={s.hProgress} aria-hidden="true"><span data-anim="hbar" /></div>
            <ul className={s.wfNotes}>
              {workflowNotes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </section>

        {/* ── 06 Six pillars ──────────────────────────────────────── */}
        <section className={`${s.section} ${s.ink2}`} id="features" aria-labelledby="pillars-title">
          <div className={s.wrap}>
            <EvidenceLabel n="06">Six product pillars</EvidenceLabel>
            <h2 id="pillars-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">From one trade record to a discipline routine. <em>Six pillars, one journal.</em></h2>
            <div className={s.pillarLayout}>
              <nav className={s.pillarIndex} aria-label="Product pillars">
                <ol>
                  {pillars.map((p) => (
                    <li key={p.id}><a href={`#pillar-${p.id}`} data-pillar-link=""><span>{p.letter}</span>{p.name}</a></li>
                  ))}
                </ol>
                <Link className={s.textLink} href="/features">All features in detail <ArrowUpRight size={14} aria-hidden="true" /></Link>
              </nav>
              <div className={s.chapters}>
                {pillars.map((p) => (
                  <article key={p.id} id={`pillar-${p.id}`} className={s.chapter} aria-labelledby={`pillar-${p.id}-title`} data-anim="chapter">
                    <header className={s.chapterHead}>
                      <span className={s.chapterLetter} data-anim="letter" aria-hidden="true">{p.letter}</span>
                      <div>
                        <h3 id={`pillar-${p.id}-title`}><FeatureIcon name={p.icon} size={24} />{p.name}</h3>
                        <p>{p.promise}</p>
                      </div>
                    </header>
                    <dl className={s.triad}>
                      <div data-anim="rise"><dt>What it does</dt><dd>{p.what}</dd></div>
                      <div data-anim="rise"><dt>How it works</dt><dd>{p.how}</dd></div>
                      <div data-anim="rise"><dt>Why it helps</dt><dd>{p.why}</dd></div>
                    </dl>
                    {p.screen && (
                      <div className={s.chapterScreen} data-anim="parallax">
                        <ScreenSlot screen={p.screen} name={p.name} sizes="(max-width: 1080px) 100vw, 900px" />
                      </div>
                    )}
                    <PillarBody pillar={p} />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 07 Assessment ───────────────────────────────────────── */}
        <section className={s.section} id="assessment" aria-labelledby="assessment-title">
          <div className={`${s.wrap} ${s.toolSplit}`}>
            <div className={`${s.splitHead} ${s.stickyHead}`}>
              <EvidenceLabel n="07">Trading psychology assessment</EvidenceLabel>
              <h2 id="assessment-title" className={s.h2} data-anim="rise-title">Six honest questions. <em>Two minutes of reflection.</em></h2>
              <p className={s.margin}>Look at how you respond to losses, wins, rules and review — then see which Edgecipline capabilities relate to the themes in your answers. No sign-up needed.</p>
              <FeatureIcon name="assessment" size={40} />
            </div>
            <div data-anim="rise"><Assessment /></div>
          </div>
        </section>

        {/* ── 08 Product tour ─────────────────────────────────────── */}
        <section className={`${s.section} ${s.ink2}`} id="tour" aria-labelledby="tour-title">
          <div className={s.wrap}>
            <EvidenceLabel n="08">Interactive product tour</EvidenceLabel>
            <h2 id="tour-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">Walk through the app. <em>Journal to Trading DNA.</em></h2>
            <p className={s.lead}>The application keeps its own light appearance; screens appear here as they look in the app. Every sample value is labelled as illustrative.</p>
            <div data-anim="rise"><ProductTour /></div>
          </div>
        </section>

        {/* ── 09 Calculator ───────────────────────────────────────── */}
        <section className={s.section} id="calculator" aria-labelledby="calc-title">
          <div className={`${s.wrap} ${s.toolSplit}`}>
            <div className={`${s.splitHead} ${s.stickyHead}`}>
              <EvidenceLabel n="09">Trading mistake cost calculator</EvidenceLabel>
              <h2 id="calc-title" className={s.h2} data-anim="rise-title">What might emotional trades be costing you? <em>Your numbers, your estimate.</em></h2>
              <p className={s.margin}>Enter your own estimate of emotional or rule-breaking trades and their average loss. The arithmetic is simple and shown in full — nothing is predicted.</p>
              <a className={s.textLink} href="#pillar-psychology">How Psychology Cost uses real records <ArrowRight size={14} aria-hidden="true" /></a>
            </div>
            <div data-anim="rise"><MistakeCalculator /></div>
          </div>
        </section>

        {/* ── 10 Outcomes ─────────────────────────────────────────── */}
        <section className={`${s.section} ${s.paper}`} id="outcomes" aria-labelledby="outcomes-title">
          <div className={s.wrap}>
            <EvidenceLabel n="10">Outcomes and value</EvidenceLabel>
            <h2 id="outcomes-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">What Edgecipline is <em>designed to help with.</em></h2>
            <ol className={s.outcomes}>
              {outcomes.map(([name, text], i) => (
                <li key={name} data-anim="rise">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <p className={s.fine}>Educational coaching based on your own data — not financial advice. Edgecipline does not guarantee profitability, discipline or consistency.</p>
          </div>
        </section>

        {/* ── 11 Pricing preview ──────────────────────────────────── */}
        <section className={s.section} id="pricing" aria-labelledby="pricing-title">
          <div className={s.wrap}>
            <EvidenceLabel n="11">Pricing preview</EvidenceLabel>
            <h2 id="pricing-title" className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">Start free. <em>Upgrade when the journal earns it.</em></h2>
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
                    {proPlans.map((p) => (
                      <tr key={p.term}><th scope="row">{p.term}</th><td>{p.price}</td><td>{p.perMonth}</td></tr>
                    ))}
                  </tbody>
                </table>
                <ul>{proLines.map((l) => <li key={l}><Check size={14} aria-hidden="true" />{l}</li>)}</ul>
              </article>
            </div>
            <p className={s.fine}>Plans become available at public launch. Prices in INR. <Link href="/pricing">See full pricing details</Link>.</p>
          </div>
        </section>

        {/* ── 12 FAQ preview ──────────────────────────────────────── */}
        <section className={`${s.section} ${s.ink2}`} id="faq" aria-labelledby="faq-title">
          <div className={`${s.wrap} ${s.split}`}>
            <div className={`${s.splitHead} ${s.stickyHead}`}>
              <EvidenceLabel n="12">FAQ</EvidenceLabel>
              <h2 id="faq-title" className={s.h2} data-anim="rise-title">Questions, <em>answered plainly.</em></h2>
              <p className={s.margin}>More in the <Link href="/faq">full FAQ</Link> and the <Link href="/privacy">Privacy Policy</Link>.</p>
            </div>
            <div className={s.faq}>
              {homeFaq.map((item) => (
                <details key={item.id} id={`faq-${item.id}`} data-anim="rise">
                  <summary>{item.q}<span aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 13 Final CTA ────────────────────────────────────────── */}
        <section className={`${s.section} ${s.final}`} id="launch-updates" aria-labelledby="final-title">
          <div className={s.finalWords} aria-hidden="true">
            <span data-anim="drift">Trade with discipline. Trade with discipline.</span>
            <span data-anim="drift">Discipline over emotion. Discipline over emotion.</span>
          </div>
          <div className={`${s.wrap} ${s.finalGrid}`}>
            <div>
              <EvidenceLabel n="13">Get launch updates</EvidenceLabel>
              <h2 id="final-title" className={s.statement} data-anim="rise-title">Be there when <em>Edgecipline launches.</em></h2>
              <p className={s.lead}>{LAUNCH_STATUS}</p>
              <ul className={s.finalPoints}>
                <li>An email when the public launch happens.</li>
                <li>Product and plan updates around launch.</li>
                <li>Only your email is required — name, phone and experience are optional. See the <Link href="/privacy">Privacy Policy</Link>.</li>
              </ul>
            </div>
            <div className={s.finalForm} data-anim="rise">
              <WaitlistForm submitLabel="Get launch updates" />
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
