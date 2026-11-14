import s from "@/components/site/site.module.css";

/**
 * Inline versions of the asset pack's editorial graphics
 * (02-hero-art/hero_trade_record_to_behaviour_trace.svg and
 * 03-editorial-graphics/missing_piece_four_dimensions.svg).
 *
 * Same geometry and meaning as the supplied files, redrawn inline so the
 * evidence lines can draw on, the type uses the brand mono, and each graphic
 * carries an accessible title. Neither shows real performance data.
 */

const TRACE_POINTS: readonly (readonly [number, number])[] = [
  [40, 330], [105, 300], [160, 315], [215, 190], [275, 210], [330, 130],
  [385, 160], [435, 60], [490, 90], [545, 40], [605, 65], [655, 20],
];

/** The right-hand half of the hero art: a journal resolving into a trace. */
export function BehaviourTrace() {
  const d = TRACE_POINTS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <svg className={s.traceSvg} viewBox="0 0 700 400" role="img" aria-labelledby="home-trace-t home-trace-d">
      <title id="home-trace-t">Behaviour trace</title>
      <desc id="home-trace-d">
        An abstract line connecting a series of trade records, showing how repeated records reveal a behavioural pattern. Decorative; not performance data.
      </desc>
      <g className={s.traceGrid} aria-hidden="true">
        {[60, 140, 220, 300, 380].map((y) => <path key={y} d={`M0 ${y}H700`} />)}
      </g>
      <path className={`${s.draw} ${s.traceLine}`} d={d} pathLength={1} />
      {TRACE_POINTS.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          className={s.tracePoint}
          cx={x}
          cy={y}
          r="6"
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}

/*
 * §03 — one trade record, four connected dimensions.
 *
 * Built as real-looking record cards (the app's light card style) around a
 * central journal entry, so the idea reads as an actual product record rather
 * than an abstract diagram. Cards name the fields the app records and what
 * each holds (PRD v3 §9.4, §9.6, §12.10) — no sample values, so nothing on
 * the board can be mistaken for real trade data. HomeMotion drives the pinned reveal through
 * the data-node / data-link / data-core / data-check hooks.
 */

const LINKS = [
  // perimeter (card ↔ card)
  "M17 17 L83 17", "M83 17 L83 83", "M83 83 L17 83", "M17 83 L17 17",
  // spokes (card → journal)
  "M17 17 L50 50", "M83 17 L50 50", "M83 83 L50 50", "M17 83 L50 50",
] as const;

export function FourDimensions() {
  return (
    <figure className={s.boardWrap} aria-labelledby="board-cap">
      <div className={s.board}>
      <svg className={s.boardLinks} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {LINKS.map((d, i) => (
          <path key={d} data-link="" className={`${s.draw} ${s.boardLink}`} d={d} pathLength={1} vectorEffect="non-scaling-stroke" style={{ "--i": i } as React.CSSProperties} />
        ))}
        {LINKS.slice(4).map((d) => (
          <path key={`f-${d}`} data-flow="" className={s.boardFlow} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className={`${s.recCard} ${s.posA}`} data-node="">
        <p className={s.recHead}><span>Execution</span><b>From your screenshot</b></p>
        <dl className={s.recRows}>
          <div><dt>Instrument</dt><dd>Pair or symbol</dd></div>
          <div><dt>Direction</dt><dd>Buy / sell</dd></div>
          <div><dt>Size</dt><dd>Lots / quantity</dd></div>
          <div><dt>Entry · exit</dt><dd>Prices</dd></div>
          <div><dt>SL · TP</dt><dd>Risk : reward</dd></div>
        </dl>
      </div>

      <div className={`${s.recCard} ${s.posB}`} data-node="">
        <p className={s.recHead}><span>Psychology</span><b>Your decision</b></p>
        <dl className={s.recRows}>
          <div><dt>Entry basis</dt><dd>Plan · emotion · impulsive</dd></div>
          <div><dt>Mood · confidence</dt><dd>Each 1–5</dd></div>
          <div><dt>Emotion tags</dt><dd>Your tags</dd></div>
          <div><dt>Mistake · lesson</dt><dd>Your notes</dd></div>
        </dl>
      </div>

      <div className={`${s.recCard} ${s.posC}`} data-node="">
        <p className={s.recHead}><span>Setup rules</span><b>Your checklist</b></p>
        <ul className={s.recChecks}>
          <li data-ok=""><i aria-hidden="true" />Pick a saved setup</li>
          <li data-ok=""><i aria-hidden="true" />Tick the rules you followed</li>
          <li data-ok=""><i aria-hidden="true" />Up to 20 rules per setup</li>
        </ul>
        <p className={s.recScore}><span>Setup score</span><b>rules followed ÷ rules</b></p>
      </div>

      <div className={`${s.recCard} ${s.posD}`} data-node="">
        <p className={s.recHead}><span>P&amp;L</span><b>The outcome</b></p>
        <dl className={s.recRows}>
          <div><dt>P&amp;L</dt><dd>Result</dd></div>
          <div><dt>Costs</dt><dd>Commission · swap</dd></div>
          <div><dt>Indian mode</dt><dd>Brokerage · STT · taxes</dd></div>
          <div><dt>Session</dt><dd>When you traded</dd></div>
        </dl>
      </div>

      <div className={`${s.journalCard} ${s.posCenter}`} data-core="">
        <p className={s.journalHead}><span className={s.journalDot} aria-hidden="true" />One journal entry</p>
        <ul>
          {["Execution", "Psychology", "Setup rules", "P&L"].map((d) => (
            <li key={d} data-check=""><i aria-hidden="true" />{d}<span>connected</span></li>
          ))}
        </ul>
        <p className={s.journalFoot}>Pattern-ready record</p>
      </div>
      </div>

      <figcaption id="board-cap" className={s.boardCap}>
        <span className={s.boardTag}>The four parts of every trade record</span>
        Execution, psychology, setup rules and P&amp;L connected in a single journal entry.
      </figcaption>
    </figure>
  );
}
