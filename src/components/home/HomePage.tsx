import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  PLAN_QUALITY_NOTE, hero, homeFaq, introFlow, isList, isNotList, missingQuestions, outcomes, pillars,
  plans, reality, routine, tourStops, workflowNotes, type Screen,
} from "@/data/home";
import type { CSSProperties } from "react";
import { FOUNDERS_PATH, founderPath, founders } from "@/data/founders";
import { SiteShell } from "@/components/site/SiteShell";
import { Assessment } from "./Assessment";
import { MistakeCalculator } from "./MistakeCalculator";
import { ProductTour } from "./ProductTour";
import { GapChart } from "./v2/GapChart";
import { HeroGame } from "./v2/HeroGame";
import { HomeLoader } from "./v2/HomeLoader";
import { ScrollFx } from "./v2/ScrollFx";
import h from "./v2/home.module.css";

/**
 * The homepage, "Fresh Mint" layout (owner's choice, Dec 2026). Content comes
 * from src/data/home.ts; the hero game and the gap chart are the two
 * interactive pieces. Every product claim follows PRD v4.0.
 */

/** PRD §3.1: platforms and the ten Indian brokers screenshots are read from. */
const SOURCES = ["MT4", "MT5", "cTrader", "Zerodha", "Upstox", "Angel One", "Dhan", "Groww", "Fyers", "5paisa", "ICICI Direct", "Kotak Securities", "Paytm Money"];

/** Stagger index for scroll reveals. */
const st = (i: number) => ({ "--i": i }) as CSSProperties;

const pillar = (id: string) => pillars.find((p) => p.id === id)!;
const tourScreen = (id: string) => tourStops.find((t) => t.id === id)?.screen ?? null;

/** Bento tiles: pillar, size, tone and an optional real screen. */
const TILES: { id: string; size: string; tone?: string; tag: string; screen?: Screen | null; bullets: number; from?: number }[] = [
  { id: "psychology", size: h.s7, tone: h.tileGreen, tag: "Psychology", screen: tourScreen("psychology"), bullets: 3 },
  { id: "coaching", size: h.s5, tone: h.tileTint, tag: "Coaching", screen: tourScreen("coach"), bullets: 0 },
  { id: "capture", size: h.s4, tag: "Capture", bullets: 3 },
  { id: "process", size: h.s4, tag: "Process", bullets: 3 },
  { id: "performance", size: h.s4, tag: "Performance", bullets: 3, from: 1 },
  { id: "discipline", size: h.s8, tone: h.tileTint, tag: "Discipline", bullets: 4 },
];

function Tile({ t, i }: { t: (typeof TILES)[number]; i: number }) {
  const p = pillar(t.id);
  return (
    <article className={`${h.tile} ${t.size} ${t.tone ?? ""}`} aria-labelledby={`tile-${t.id}`} data-r="scale" style={st(i % 3)}>
      <span className={h.tileTag}>{t.tag}</span>
      <h3 id={`tile-${t.id}`}>{p.name}</h3>
      <p>{p.what}</p>
      {t.bullets > 0 && (
        <ul>{p.features.slice(t.from ?? 0, (t.from ?? 0) + t.bullets).map(([name]) => <li key={name}>{name}</li>)}</ul>
      )}
      {t.screen && (
        <div className={h.tileShot}>
          <Image src={t.screen.src} alt={t.screen.alt} width={t.screen.width} height={t.screen.height} sizes="(max-width: 1024px) 100vw, 760px" />
        </div>
      )}
    </article>
  );
}

export function HomePage() {
  return (
    <SiteShell className={h.page} launchCta="13">
      <HomeLoader />
      <ScrollFx />
      {/* ── Hero: message + the 30-second discipline challenge ───────── */}
      <section className={h.hero} id="top" aria-labelledby="hero-title" data-parallax="">
        <div className={`${h.wrap} ${h.heroGrid}`}>
          <div className={`${h.heroCopy} ${h.pxSlow}`}>
            <h1 id="hero-title" className={h.h1}>
              {/* The coined brand name opens the h1, so search and answer
                  engines read "Edgecipline" as the page's subject. */}
              <span className={h.eyebrow}><b>Edgecipline</b>AI Discipline Coach for Forex &amp; Indian F&amp;O traders</span>
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <p className={h.lede}>{hero.wedge}</p>
            <div className={h.ctas}>
              <a className={h.btnP} href="#waitlist">Get launch updates <ArrowRight size={18} aria-hidden="true" /></a>
              <a className={h.btnS} href="#how-it-works">See how it works</a>
            </div>
            <p className={h.soon}>Public launch coming soon · Free plan for life</p>
          </div>
          <div className={h.pxFast}><HeroGame /></div>
        </div>
      </section>

      {/* ── Where screenshots come from ──────────────────────────────── */}
      <div className={h.strip}>
        <div className={`${h.wrap} ${h.stripIn}`}>
          <p>Reads screenshots from</p>
          <div className={h.marquee}>
            <ul className={h.logos} aria-label="Supported platforms and brokers">
              {SOURCES.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <ul className={h.logos} aria-hidden="true">
              {SOURCES.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* ── The gap: P&L without mistakes ────────────────────────────── */}
      <section className={h.gapBand} aria-labelledby="gap-title">
        <div className={`${h.wrap} ${h.secHead}`} data-r="">
          <div>
            <span className={h.pill}>P&amp;L without mistakes</span>
            <h2 id="gap-title" className={h.h2}>See the trader you’d be <em>without the emotional trades.</em></h2>
          </div>
          <p className={h.sub}>Every revenge trade, FOMO entry and broken rule leaves a gap between what you made and what your plan would have made. Your coach shows you that gap.</p>
        </div>
        <GapChart />
      </section>

      {/* ── The problem ──────────────────────────────────────────────── */}
      <section className={h.band} id="reality" aria-labelledby="reality-title">
        <div className={`${h.wrap} ${h.prob}`}>
          <div className={h.probHead} data-r="left">
            <span className={h.pill}>The problem</span>
            <h2 id="reality-title" className={h.h2}>Every trader has rules. <em>Few have someone holding them to it.</em></h2>
            <p className={h.sub}>A broken streak or a losing day is information, and information is what a coach works with.</p>
          </div>
          <div>
            <ol className={h.cards2}>
              {reality.map((r, i) => (
                <li key={r.title} className={h.card} data-r="" style={st(i)}>
                  <span className={h.num}>{i + 1}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ol>
            <div className={h.questions} data-r="">
              <h3>Questions your coach answers from your own trades</h3>
              <ol>{missingQuestions.map((q, i) => <li key={q}><span>Q{i + 1}</span>{q}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className={`${h.band} ${h.mint}`} id="how-it-works" aria-labelledby="how-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>How it works</span>
              <h2 id="how-title" className={h.h2}>From one screenshot to <em>one clear next step.</em></h2>
            </div>
            <p className={h.sub}>No typing, no spreadsheets. Your coach works from the trades you already take.</p>
          </div>
          <ol className={h.steps}>
            {introFlow.map(([name, text], i) => (
              <li key={name} data-r="" style={st(i)}>
                <div className={h.stepNum}><span>{i + 1}</span><i aria-hidden="true" /></div>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className={h.notes}>{workflowNotes.map((n, i) => <li key={n} data-r="" style={st(i)}>{n}</li>)}</ul>
        </div>
      </section>

      {/* ── What the coach does ──────────────────────────────────────── */}
      <section className={h.band} id="features" aria-labelledby="features-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>What your coach does</span>
              <h2 id="features-title" className={h.h2}>Six ways it keeps you <em>disciplined.</em></h2>
            </div>
            <p className={h.sub}>Each one works from your own trades. Nothing is a signal or a prediction.</p>
          </div>
          <div className={h.bento}>
            {TILES.map((t, i) => <Tile key={t.id} t={t} i={i} />)}
            <article className={`${h.tile} ${h.s4}`} aria-labelledby="tile-markets" data-r="scale" style={st(1)}>
              <span className={h.tileTag}>Markets</span>
              <h3 id="tile-markets">Forex and Indian F&amp;O</h3>
              <p>MT4, MT5, cTrader and ten Indian brokers. Each market keeps its own journal and coaching.</p>
              <ul><li><Link href="/forex">Forex traders</Link></li><li><Link href="/indian-markets">Indian stocks and F&amp;O</Link></li></ul>
            </article>
          </div>
          <Link className={h.more} href="/features">See every feature in detail →</Link>
        </div>
      </section>

      {/* ── Daily routine ────────────────────────────────────────────── */}
      <section className={`${h.band} ${h.mint}`} aria-labelledby="routine-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>Your daily routine</span>
              <h2 id="routine-title" className={h.h2}>A coach for <em>every part of the day.</em></h2>
            </div>
            <p className={h.sub}>Small steps you can keep, tracked for you automatically.</p>
          </div>
          <ol className={h.routine}>
            {routine.map(([time, name, text], i) => (
              <li key={name} className={h.rt} data-r="" style={st(i)}><small>{time}</small><b>{name}</b><span>{text}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Product tour (real screens) ──────────────────────────────── */}
      <section className={h.band} id="tour" aria-labelledby="tour-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>Inside the app</span>
              <h2 id="tour-title" className={h.h2}>Walk through <em>your coach.</em></h2>
            </div>
            <p className={h.sub}>Real screens from the Edgecipline app, from the journal to Trading DNA.</p>
          </div>
          <div className={h.toolBody} data-r="scale"><ProductTour /></div>
        </div>
      </section>

      {/* ── Psychology assessment ────────────────────────────────────── */}
      <section className={`${h.band} ${h.mint}`} id="assessment" aria-labelledby="assessment-title">
        <div className={`${h.wrap} ${h.toolGrid}`}>
          <div className={h.toolHead} data-r="left">
            <span className={h.pill}>Free self-check</span>
            <h2 id="assessment-title" className={h.h2}>Six honest questions. <em>Two minutes.</em></h2>
            <p className={h.sub}>See how you respond to losses, wins, rules and review, and which Edgecipline features match your answers. No sign-up needed.</p>
          </div>
          <div className={h.toolBody} data-r="scale"><Assessment /></div>
        </div>
      </section>

      {/* ── Mistake cost calculator ──────────────────────────────────── */}
      <section className={h.band} id="calculator" aria-labelledby="calc-title">
        <div className={`${h.wrap} ${h.toolGrid}`}>
          <div className={h.toolHead} data-r="left">
            <span className={h.pill}>Mistake cost calculator</span>
            <h2 id="calc-title" className={h.h2}>What might emotional trades <em>be costing you?</em></h2>
            <p className={h.sub}>Enter your own estimate. The arithmetic is shown in full, and nothing is predicted.</p>
          </div>
          <div className={h.toolBody} data-r="scale"><MistakeCalculator /></div>
        </div>
      </section>

      {/* ── What it is, what it is not ───────────────────────────────── */}
      <section className={`${h.band} ${h.mint}`} id="introducing" aria-labelledby="is-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>Introducing Edgecipline</span>
              <h2 id="is-title" className={h.h2}>An AI discipline coach. <em>Not a signals app.</em></h2>
            </div>
            <p className={h.sub}>Educational coaching based on your own data. Edgecipline does not guarantee profitability, discipline or consistency.</p>
          </div>
          <div className={h.isGrid}>
            <div className={`${h.isCard} ${h.isYes}`} data-r="" style={st(0)}><h3>Edgecipline is</h3><ul>{isList.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className={`${h.isCard} ${h.isNo}`} data-r="" style={st(1)}><h3>Edgecipline is not</h3><ul>{isNotList.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <ol className={h.outcomes}>
            {outcomes.map(([name, text], i) => (
              <li key={name} className={h.card} data-r="" style={st(i)}><span className={h.num}>{i + 1}</span><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────── */}
      <section className={h.band} id="pricing" aria-labelledby="pricing-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>Pricing</span>
              <h2 id="pricing-title" className={h.h2}>Start free. <em>Upgrade when your coach earns it.</em></h2>
            </div>
            <p className={h.sub}>{PLAN_QUALITY_NOTE}</p>
          </div>
          <div className={h.plans}>
            {plans.map((p, i) => (
              <article key={p.id} className={`${h.plan} ${p.featured ? h.planPro : ""}`} aria-labelledby={`plan-${p.id}`} data-r="" style={st(i)}>
                <p className={h.planName} id={`plan-${p.id}`}>{p.name}{p.featured && <span className={h.planBadge}>Recommended</span>}</p>
                <p className={h.planPrice}>{p.price} <small>{p.term}</small></p>
                <p className={h.planFor}>{p.forWho}</p>
                <ul>{p.lines.map((l) => <li key={l}>{l}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className={h.fine}>Prices in INR. Plans become available at public launch. <Link href="/pricing">Compare every feature</Link>.</p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className={`${h.band} ${h.mint}`} id="faq" aria-labelledby="faq-title">
        <div className={`${h.wrap} ${h.faq}`}>
          <div className={h.faqHead} data-r="left">
            <span className={h.pill}>FAQ</span>
            <h2 id="faq-title" className={h.h2}>Questions, <em>answered plainly.</em></h2>
            <p className={h.sub}>More in the <Link href="/faq">full FAQ</Link> and the <Link href="/privacy">Privacy Policy</Link>.</p>
          </div>
          <div>
            {homeFaq.map((item) => (
              <details key={item.id} id={`faq-${item.id}`}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founders ─────────────────────────────────────────────────── */}
      <section className={h.band} id="founders" aria-labelledby="founders-title">
        <div className={h.wrap}>
          <div className={h.secHead} data-r="">
            <div>
              <span className={h.pill}>The founders</span>
              <h2 id="founders-title" className={h.h2}>Built by two co-founders <em>of Edgecipline Private Limited.</em></h2>
            </div>
            <p className={h.sub}>One owns what gets built, the other owns how the company runs. <Link href="/about">About Edgecipline</Link> · <Link href={FOUNDERS_PATH}>Meet the founders</Link></p>
          </div>
          <div className={h.founders}>
            {founders.map((f, i) => (
              <article key={f.slug} className={h.founder} aria-labelledby={`home-founder-${f.slug}`} data-r="" style={st(i)}>
                <Image
                  className={h.founderImg}
                  src={f.image.src}
                  width={f.image.width}
                  height={f.image.height}
                  sizes="(max-width: 720px) 96px, 140px"
                  alt={`Portrait of ${f.name}, ${f.jobTitle} at Edgecipline`}
                />
                <div className={h.founderBody}>
                  <p className={h.founderRole}>{f.jobTitle}</p>
                  <h3 id={`home-founder-${f.slug}`}>{f.name}</h3>
                  <p>{f.bio}</p>
                  <Link className={h.more} href={founderPath(f)}>Read {f.name}’s profile →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
