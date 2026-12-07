import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { LAUNCH_STATUS } from "@/data/brand";
import type { Screen } from "@/data/home";
import { EvidenceLabel, FeatureIcon, ScreenSlot } from "./ui";
import p from "./pages.module.css";
import s from "./site.module.css";

/**
 * Shared page building blocks for the inner marketing pages. They reuse the
 * homepage's editorial language — §-numbered labels, a plain headline with an
 * italic green accent, thin evidence rules — so every page reads as one site.
 */

type Title = readonly [string, string?];

/* ── Page hero ──────────────────────────────────────────────────────────── */

export function PageHero({
  n = "01",
  label,
  title,
  lede,
  wedge,
  ctas = true,
  secondary,
  aside,
  chips,
  crumbs,
}: {
  /** Visible breadcrumb trail above the label: [name, href?][]. */
  crumbs?: readonly (readonly [string, string?])[];
  n?: string;
  label: string;
  title: Title;
  lede: React.ReactNode;
  wedge?: string;
  ctas?: boolean;
  /** Secondary CTA: [label, href]. */
  secondary?: readonly [string, string];
  /** Right-hand column: a screen, record card or diagram. */
  aside?: React.ReactNode;
  chips?: readonly string[];
}) {
  return (
    <section className={`${s.hero} ${p.pageHero}`} id="top" aria-labelledby="page-title">
      <div className={`${s.wrap} ${aside ? p.heroSplit : ""}`}>
        <div className={p.heroCopy}>
          {crumbs && (
            <nav aria-label="Breadcrumb">
              <ol className={p.crumbs}>
                {crumbs.map(([name, href]) => (
                  <li key={name}>{href ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
                ))}
              </ol>
            </nav>
          )}
          <p className={s.label} data-anim="hero-fade">
            <span className={s.labelNum}>§{n}</span>
            <span className={s.labelRule} aria-hidden="true" />
            <span>{label}</span>
          </p>
          <h1 id="page-title" className={p.pageTitle} data-anim="hero-title">
            {title[0]}
            {title[1] && <> <em>{title[1]}</em></>}
          </h1>
          <div className={p.pageLede} data-anim="hero-fade">{lede}</div>
          {wedge && <p className={s.heroWedge} data-anim="hero-fade"><span aria-hidden="true">→</span> {wedge}</p>}
          {ctas && (
            <div className={s.ctaRow} data-anim="hero-fade">
              <a className={s.btn} href="#waitlist" data-magnetic="">Get Launch Updates <ArrowRight size={18} aria-hidden="true" /></a>
              {secondary && (
                <Link className={s.btnGhost} href={secondary[1]}>{secondary[0]} <ArrowUpRight size={18} aria-hidden="true" /></Link>
              )}
            </div>
          )}
          {chips && (
            <ul className={s.marketChips} aria-label="At a glance" data-anim="hero-fade">
              {chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
          )}
        </div>
        {aside && <div className={p.heroAside} data-anim="hero-fade">{aside}</div>}
      </div>
    </section>
  );
}

/* ── Section ────────────────────────────────────────────────────────────── */

export function Section({
  id,
  n,
  label,
  title,
  lead,
  tone = "ink",
  layout = "stack",
  aside,
  children,
}: {
  id: string;
  n: string;
  label: string;
  title: Title;
  lead?: React.ReactNode;
  tone?: "ink" | "ink2" | "paper";
  /** "split": sticky heading column on the left, content on the right. */
  layout?: "stack" | "split";
  /** Extra content under the heading in split layout. */
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const toneClass = tone === "ink2" ? s.ink2 : tone === "paper" ? s.paper : "";
  const titleId = `${id}-title`;
  if (layout === "split") {
    return (
      <section className={`${s.section} ${toneClass}`} id={id} aria-labelledby={titleId}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={`${s.splitHead} ${s.stickyHead}`}>
            <EvidenceLabel n={n}>{label}</EvidenceLabel>
            <h2 id={titleId} className={s.h2} data-anim="rise-title">
              {title[0]}{title[1] && <> <em>{title[1]}</em></>}
            </h2>
            {lead && <div className={s.margin}>{lead}</div>}
            {aside}
          </div>
          <div>{children}</div>
        </div>
      </section>
    );
  }
  return (
    <section className={`${s.section} ${toneClass}`} id={id} aria-labelledby={titleId}>
      <div className={s.wrap}>
        <EvidenceLabel n={n}>{label}</EvidenceLabel>
        <h2 id={titleId} className={`${s.h2} ${s.h2Wide}`} data-anim="rise-title">
          {title[0]}{title[1] && <> <em>{title[1]}</em></>}
        </h2>
        {lead && <div className={s.lead}>{lead}</div>}
        {children}
      </div>
    </section>
  );
}

/* ── Feature block: what / how / problem / benefit ──────────────────────── */

export type FeatureDetail = {
  id: string;
  name: string;
  what: string;
  how: string;
  problem: string;
  benefit: string;
  screen?: Screen | null;
  /** Show the screen slot even with no screenshot yet (labelled "pending"). */
  pendingScreen?: boolean;
  platforms?: string;
};

export function FeatureBlock({ feature, index }: { feature: FeatureDetail; index: number }) {
  const hasScreen = !!feature.screen || feature.pendingScreen;
  return (
    <article className={`${p.feature} ${hasScreen ? p.featureWithScreen : ""}`} id={feature.id} aria-labelledby={`${feature.id}-name`}>
      <header className={p.featureHead} data-anim="rise">
        <span className={p.featureNo}>{String(index + 1).padStart(2, "0")}</span>
        <h3 id={`${feature.id}-name`}>{feature.name}</h3>
        {feature.platforms && <span className={p.featurePlatforms}>{feature.platforms}</span>}
      </header>
      <dl className={p.featureGrid}>
        <div data-anim="rise"><dt>What it does</dt><dd>{feature.what}</dd></div>
        <div data-anim="rise"><dt>How it works</dt><dd>{feature.how}</dd></div>
        <div data-anim="rise"><dt>The problem it addresses</dt><dd>{feature.problem}</dd></div>
        <div data-anim="rise"><dt>How it helps</dt><dd>{feature.benefit}</dd></div>
      </dl>
      {hasScreen && (
        <div className={p.featureScreen} data-anim="rise">
          <ScreenSlot screen={feature.screen ?? null} name={feature.name} sizes="(max-width: 1080px) 100vw, 860px" />
        </div>
      )}
    </article>
  );
}

/* ── Sticky in-page index (Features, FAQ, legal) ───────────────────────── */

export function PageIndex({
  label,
  items,
  footer,
}: {
  label: string;
  items: readonly { id: string; letter?: string; name: string; icon?: string }[];
  footer?: React.ReactNode;
}) {
  return (
    <nav className={s.pillarIndex} aria-label={label}>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} data-pillar-link="">
              <span>{it.letter ?? String(i + 1).padStart(2, "0")}</span>{it.name}
            </a>
          </li>
        ))}
      </ol>
      {footer}
    </nav>
  );
}

/* ── Chapter heading (lettered pillar heading, as on the homepage) ─────── */

export function ChapterHead({ letter, icon, title, promise, id }: { letter: string; icon?: string; title: string; promise: string; id: string }) {
  return (
    <header className={s.chapterHead}>
      <span className={s.chapterLetter} data-anim="letter" aria-hidden="true">{letter}</span>
      <div>
        <h2 id={id} className={p.chapterTitle}>{icon && <FeatureIcon name={icon} size={26} />}{title}</h2>
        <p>{promise}</p>
      </div>
    </header>
  );
}

/* ── Numbered editorial list (index grid) ──────────────────────────────── */

export function IndexList({ items, cols = 2 }: { items: readonly (readonly [string, string])[]; cols?: 2 | 3 }) {
  return (
    <ol className={`${s.indexGrid} ${cols === 3 ? p.indexThree : ""}`}>
      {items.map(([name, text], i) => (
        <li key={name} data-anim="rise"><span>{String(i + 1).padStart(2, "0")}</span><strong>{name}</strong><p>{text}</p></li>
      ))}
    </ol>
  );
}

/* ── Closing: get launch updates ───────────────────────────────────────── */

export function LaunchCta({ n }: { n: string }) {
  return (
    <section className={`${s.section} ${s.final}`} id="launch-updates" aria-labelledby="final-title">
      <div className={s.finalWords} aria-hidden="true">
        <span data-anim="drift">Trade with discipline. Trade with discipline.</span>
        <span data-anim="drift">Discipline over emotion. Discipline over emotion.</span>
      </div>
      <div className={`${s.wrap} ${s.finalGrid}`}>
        <div>
          <EvidenceLabel n={n}>Get launch updates</EvidenceLabel>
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
  );
}

/* ── Next-page links at the foot of a page ─────────────────────────────── */

export function NextPages({ links }: { links: readonly (readonly [string, string, string])[] }) {
  return (
    <nav className={`${s.wrap} ${p.nextPages}`} aria-label="Continue reading">
      {links.map(([label, note, href]) => (
        <Link key={href} href={href} data-anim="rise">
          <span className={p.nextNote}>{note}</span>
          <span className={p.nextLabel}>{label} <ArrowRight size={20} aria-hidden="true" /></span>
        </Link>
      ))}
    </nav>
  );
}

/* ── Fields recorded (no invented values) ──────────────────────────────── */

/** [field, what Edgecipline records in it] — facts from PRD v3, never sample numbers. */
export type RecordRow = readonly [string, string];

export function RecordCard({ head, sub, rows, note }: { head: string; sub: string; rows: readonly RecordRow[]; note: string }) {
  return (
    <figure className={p.recordCard} aria-label={head}>
      <p className={s.recordHead}><span>{head}</span><span>{sub}</span></p>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <figcaption className={p.recordFoot}><span className={p.recordNote}>{note}</span></figcaption>
    </figure>
  );
}
