"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { isHeroReady, lastHeroProgress, onHeroProgress, onHeroReady, openerDone, resetHomeFlags } from "./home-events";
import s from "./home.module.css";

const STAGES = [
  "Reading trade record",
  "Connecting execution, psychology, setup rules and P&L",
  "Opening your journal",
] as const;

// Lift at the first 3D frame, or at the ceiling — whichever comes first. If
// the ceiling wins, the static screenshot shows and the 3D fades in later.
const MIN_MS_FIRST_VISIT = 700;
const MAX_MS = 3200;
const SEEN_KEY = "home-opener-seen";

/**
 * Loading opener for the homepage. It stays up until the hero laptop has
 * rendered its first 3D frame (or has decided not to render at all), shows
 * the real loading stages as a percentage, then lifts away. The hero intro
 * and the laptop's lid only start once it is gone.
 *
 * - Rendered in the server HTML so content never flashes before it appears.
 * - Hidden by a <noscript> rule when JavaScript is off.
 * - Skipped instantly for reduced-motion visitors.
 * - Never blocks for more than MAX_MS, whatever happens.
 */
export function HomeOpener() {
  const [phase, setPhase] = useState<"loading" | "exit" | "gone">("loading");
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    resetHomeFlags();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* storage blocked */ }

    let finished = false;
    let shown = 0;
    let target = 0;
    let raf = 0;
    let exitTimer = 0;
    const born = performance.now();
    let last = born;

    const finish = () => {
      root.style.overflow = prevOverflow;
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* storage blocked */ }
      setPhase("gone");
      openerDone();
    };

    if (reduce) {
      const id = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(id);
    }

    root.style.overflow = "hidden";

    const startExit = () => {
      if (finished) return;
      finished = true;
      setPhase("exit");
      exitTimer = window.setTimeout(finish, 1000);
    };

    const render = () => {
      // Time-based easing: the counter keeps pace even when the 3D scene is
      // making frames slow on a weak device.
      const now = performance.now();
      const dt = Math.min(0.5, (now - last) / 1000);
      last = now;
      shown += (target - shown) * (1 - Math.exp(-dt * 6));
      if (target >= 1 && shown > 0.985) shown = 1;
      const pct = Math.round(shown * 100);
      if (count.current) count.current.textContent = String(pct).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (stage.current) stage.current.textContent = STAGES[Math.min(STAGES.length - 1, Math.floor(shown * STAGES.length))];

      const elapsed = performance.now() - born;
      const minMs = seen ? 0 : MIN_MS_FIRST_VISIT;
      if (!finished && shown >= 1 && elapsed >= minMs) {
        startExit();
        return;
      }
      raf = requestAnimationFrame(render);
    };

    // Creep forward on its own so the counter is never frozen, but never
    // past what has actually loaded + a little.
    const creep = window.setInterval(() => {
      target = Math.min(Math.max(target, lastHeroProgress()) + 0.012, Math.max(lastHeroProgress() + 0.15, 0.2), 0.96);
      if (isHeroReady()) target = 1;
    }, 120);

    const offProgress = onHeroProgress((v) => { target = Math.max(target, v); });
    const offReady = onHeroReady(() => { target = 1; });
    if (isHeroReady()) target = 1;
    // Hard ceiling, independent of animation frames.
    const safety = window.setTimeout(() => { target = 1; }, MAX_MS);
    const hardStop = window.setTimeout(startExit, MAX_MS + 600);

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(creep);
      window.clearTimeout(safety);
      window.clearTimeout(hardStop);
      window.clearTimeout(exitTimer);
      offProgress();
      offReady();
      root.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={s.opener} data-phase={phase} role="status" aria-live="polite" aria-label="Loading Edgecipline">
      <noscript>
        <style>{`.${s.opener}{display:none!important}`}</style>
      </noscript>
      <div className={s.openerGrid} aria-hidden="true" />
      <div className={s.openerInner}>
        <div className={s.openerMark}>
          <Image src="/brand/mark.webp" alt="" width={56} height={70} priority />
          <span className={s.openerRing} aria-hidden="true" />
        </div>
        <p className={s.openerWord} aria-hidden="true">EDGE<b>CIPLINE</b></p>
        <div className={s.openerMeter} aria-hidden="true">
          <span className={s.openerCount}><span ref={count}>000</span><small>%</small></span>
          <span className={s.openerTrack}><span ref={bar} className={s.openerBar} /></span>
          <span className={s.openerStage}><span ref={stage}>{STAGES[0]}</span>…</span>
        </div>
      </div>
      <span className={s.openerCurtain} aria-hidden="true" />
    </div>
  );
}
