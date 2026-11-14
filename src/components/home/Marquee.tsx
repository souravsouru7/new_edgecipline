import s from "@/components/site/site.module.css";

/**
 * The evidence strip: the actual fields an Edgecipline trade record holds
 * (PRD v3 §9.4), scrolling in two directions. Labels only — no prices, no
 * values. The loop is pure CSS; HomeMotion only adds a velocity skew.
 */
const ROWS = [
  ["Instrument", "Direction", "Size", "Entry", "Exit", "Stop loss", "Take profit", "P&L", "Session", "Strategy", "Risk:reward"],
  ["Entry basis", "Mood", "Confidence", "Emotion tags", "Mistake", "Lesson", "Would retake", "Setup score", "Rules followed", "Self-rated quality"],
] as const;

export function Marquee() {
  return (
    <div className={s.marquee} data-anim="marquee" aria-hidden="true">
      {ROWS.map((row, r) => (
        <div key={r} className={s.marqueeRow} data-anim="marquee-row">
          <div className={`${s.marqueeTrack} ${r % 2 ? s.marqueeReverse : ""}`}>
            {[0, 1].map((copy) => (
              <span key={copy} className={s.marqueeSet}>
                {row.map((label) => (
                  <span key={label} className={s.marqueeItem}>
                    {label}
                    <i aria-hidden="true">✦</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
