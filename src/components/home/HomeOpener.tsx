"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { isHeroReady, isOpenerDone, lastHeroProgress, onHeroProgress, onHeroReady, openerDone } from "@/components/site/home-events";
import s from "@/components/site/site.module.css";

/** Honest stage labels, keyed to where the real loading actually is. */
const STAGES: readonly (readonly [number, string])[] = [
  [0, "Loading typefaces"],
  [0.18, "Loading the 3D engine"],
  [0.3, "Loading real app screens"],
  [0.72, "Building reflections"],
  [0.86, "Compiling the scene"],
  [0.99, "Ready"],
];
const stageFor = (v: number) => STAGES.reduce((label, [at, text]) => (v >= at ? text : label), STAGES[0][1]);

const MIN_MS_FIRST_VISIT = 900; // reads as intentional, never as a flash
const HOLD_AT_100_MS = 220; // a beat at 100% before the curtain lifts
const EXIT_MS = 900; // curtain duration (matches CSS)
const SAFETY_MS = 8000; // only a broken GPU ever reaches this
const SEEN_KEY = "edg-opener-seen";

/**
 * The homepage loader.
 *
 * It covers the page until the hero is genuinely ready — the 3D laptop
 * compiled and rendering (or, without 3D, the real screenshot decoded) — so
 * the hero is only ever revealed complete. Progress is real: typefaces
 * (15%) plus the scene's own steps (85%), shown on a ring around the mark and
 * a hairline bar; the display eases toward the real value and never runs
 * ahead of it.
 *
 * On ready it holds at 100% for a beat, then lifts as a curtain. The laptop
 * lid and the headline start on the same frame (`openerDone`).
 *
 * - Server-rendered, so nothing flashes before it; hidden without JavaScript.
 * - Reduced motion: removed at once, nothing animates.
 * - Shown once per page load. Returning to `/` by client navigation (the
 *   page is kept alive) does nothing: no scroll lock, no replay.
 */
export function HomeOpener() {
  const [phase, setPhase] = useState<"loading" | "exit" | "gone">(() =>
    typeof window !== "undefined" && isOpenerDone() ? "gone" : "loading",
  );
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const stage = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Already shown in this page load (client navigation back to `/`); the
    // initial state rendered nothing.
    if (isOpenerDone()) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* storage blocked */ }

    const release = () => {
      root.style.overflow = prevOverflow;
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* storage blocked */ }
      openerDone();
    };

    if (reduce) {
      release();
      const id = requestAnimationFrame(() => setPhase("gone"));
      return () => cancelAnimationFrame(id);
    }

    root.style.overflow = "hidden";

    let fonts = 0;
    let scene = Math.max(lastHeroProgress(), isHeroReady() ? 1 : 0);
    let shown = 0;
    let raf = 0;
    let exiting = false;
    let fullAt = 0;
    const timers: number[] = [];
    const born = performance.now();
    let last = born;

    document.fonts.ready.then(() => { fonts = 1; });
    const offProgress = onHeroProgress((v) => { scene = Math.max(scene, v); });
    const offReady = onHeroReady(() => { scene = 1; });
    timers.push(window.setTimeout(() => { fonts = 1; scene = 1; }, SAFETY_MS));

    const startExit = () => {
      if (exiting) return;
      exiting = true;
      setPhase("exit");
      release(); // lid + headline begin as the curtain starts to lift
      timers.push(window.setTimeout(() => setPhase("gone"), EXIT_MS));
    };

    const render = () => {
      const now = performance.now();
      const target = fonts * 0.15 + scene * 0.85;
      // Ease toward the real value, at most ~1.6/s so it never jumps. Once
      // everything is genuinely ready, finish briskly (~300ms) even if frames
      // are slow — the visitor should never wait on the counter itself.
      const done = target >= 1;
      const dt = Math.min(done ? 0.3 : 0.1, (now - last) / 1000);
      last = now;
      shown += Math.min((target - shown) * (1 - Math.exp(-dt * (done ? 14 : 7))), dt * (done ? 3.5 : 1.6));
      if (target >= 1 && shown > 0.995) shown = 1;

      const pct = Math.round(shown * 100);
      if (count.current) count.current.textContent = String(pct).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - shown);
      if (stage.current) stage.current.textContent = stageFor(shown);

      if (shown >= 1) {
        if (!fullAt) fullAt = now;
        const minMs = seen ? 0 : MIN_MS_FIRST_VISIT;
        if (now - fullAt >= HOLD_AT_100_MS && now - born >= minMs) {
          startExit();
          return;
        }
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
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
      <div className={s.openerInner} aria-hidden="true">
        <div className={s.openerMark}>
          <svg className={s.openerRing} viewBox="0 0 120 120">
            <circle className={s.openerRingTrack} cx="60" cy="60" r="56" />
            <circle ref={ring} className={s.openerRingFill} cx="60" cy="60" r="56" pathLength={1} />
          </svg>
          <Image src="/brand/mark.webp" alt="" width={56} height={70} priority />
        </div>
        <p className={s.openerWord}>EDGE<b>CIPLINE</b></p>
        <p className={s.openerTag}>AI discipline coach for retail traders</p>
      </div>
      <div className={s.openerFoot} aria-hidden="true">
        <span className={s.openerStage}><span ref={stage}>{STAGES[0][1]}</span></span>
        <span className={s.openerCount}><span ref={count}>000</span><small>%</small></span>
      </div>
      <span className={s.openerTrack} aria-hidden="true"><span ref={bar} className={s.openerBar} /></span>
    </div>
  );
}
