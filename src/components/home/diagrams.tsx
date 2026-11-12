import s from "./home.module.css";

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
 * than an abstract diagram. Every value is illustrative and internally
 * consistent (0.10 lot EURUSD, 29 pips ≈ $29), and the board says so.
 * Field names follow PRD v3 §9.4. HomeMotion drives the pinned reveal through
 * the data-node / data-link / data-core / data-check hooks.
 */

const LINKS = [
  // perimeter (card ↔ card)
  "M17 17 L83 17", "M83 17 L83 83", "M83 83 L17 83", "M17 83 L17 17",
  // spokes (card → journal)
  "M17 17 L50 50", "M83 17 L50 50", "M83 83 L50 50", "M17 83 L50 50",
] as const;

function Dots({ value, of = 5 }: { value: number; of?: number }) {
  return (
    <span className={s.dots} role="img" aria-label={`${value} of ${of}`}>
      {Array.from({ length: of }, (_, i) => <i key={i} data-on={i < value || undefined} />)}
    </span>
  );
}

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
        <p className={s.recHead}><span>Execution</span><b>EURUSD · Long</b></p>
        <dl className={s.recRows}>
          <div><dt>Size</dt><dd>0.10 lot</dd></div>
          <div><dt>Entry</dt><dd>1.08420</dd></div>
          <div><dt>Exit</dt><dd>1.08710</dd></div>
          <div><dt>Stop loss</dt><dd>1.08250</dd></div>
          <div><dt>Risk : reward</dt><dd>1 : 1.7</dd></div>
        </dl>
      </div>

      <div className={`${s.recCard} ${s.posB}`} data-node="">
        <p className={s.recHead}><span>Psychology</span><b>Before entry</b></p>
        <dl className={s.recRows}>
          <div><dt>Entry basis</dt><dd><span className={s.pill}>Plan</span></dd></div>
          <div><dt>Mood</dt><dd><Dots value={4} /></dd></div>
          <div><dt>Confidence</dt><dd><Dots value={3} /></dd></div>
          <div><dt>Emotion tags</dt><dd><span className={s.pill}>Calm</span><span className={s.pill}>Focused</span></dd></div>
        </dl>
      </div>

      <div className={`${s.recCard} ${s.posC}`} data-node="">
        <p className={s.recHead}><span>Setup rules</span><b>Pullback</b></p>
        <ul className={s.recChecks}>
          <li data-ok=""><i aria-hidden="true" />Trend aligned</li>
          <li data-ok=""><i aria-hidden="true" />Pullback to level</li>
          <li data-ok=""><i aria-hidden="true" />Confirmation candle</li>
          <li><i aria-hidden="true" />News checked</li>
        </ul>
        <p className={s.recScore}><span>Setup score</span><b>75%</b><span className={s.scoreBar}><span style={{ width: "75%" }} /></span></p>
      </div>

      <div className={`${s.recCard} ${s.posD}`} data-node="">
        <p className={s.recHead}><span>P&amp;L</span><b>Closed</b></p>
        <p className={s.recBig}>+$28.30</p>
        <dl className={s.recRows}>
          <div><dt>Gross</dt><dd>+$29.00</dd></div>
          <div><dt>Commission</dt><dd>−$0.70</dd></div>
          <div><dt>Session</dt><dd>London</dd></div>
        </dl>
      </div>

      <div className={`${s.journalCard} ${s.posCenter}`} data-core="">
        <p className={s.journalHead}><span className={s.journalDot} aria-hidden="true" />Journal entry #0148</p>
        <ul>
          {["Execution", "Psychology", "Setup rules", "P&L"].map((d) => (
            <li key={d} data-check=""><i aria-hidden="true" />{d}<span>connected</span></li>
          ))}
        </ul>
        <p className={s.journalFoot}>Pattern-ready record</p>
      </div>
      </div>

      <figcaption id="board-cap" className={s.boardCap}>
        <span className={s.boardTag}>Illustrative record — not real trade data</span>
        One trade with execution, psychology, setup rules and P&amp;L connected in a single journal entry.
      </figcaption>
    </figure>
  );
}
