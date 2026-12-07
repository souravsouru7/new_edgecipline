"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import h from "./home.module.css";

/**
 * The hero's 30-second discipline challenge: six real trading moments, five
 * seconds each. A live price line runs behind it the whole time. Scores map
 * to the app's Mind Score level names (PRD v4.0 §9.10a). For fun only: no
 * advice, and every situation describes a behaviour, never a market call.
 */

type Moment = { s: string; a: string; b: string; good: "a" | "b"; ok: string; no: string };

const MOMENTS: Moment[] = [
  { s: "Price just jumped 2% in one minute. Everyone in your group is buying.", a: "Chase it now", b: "Wait for my setup", good: "b",
    ok: "Discipline. Chasing a spike is how FOMO trades start.", no: "That was FOMO. Edgecipline tags it and shows what it costs you." },
  { s: "You just lost ₹2,000 on the last trade.", a: "Win it back right now", b: "Step away for 30 minutes", good: "b",
    ok: "Calm after a loss. Your Mind Score likes that.", no: "That's revenge trading. Tilt Guard warns you at exactly this moment." },
  { s: "Your setup appears. All 5 checklist rules are ticked.", a: "Take the trade", b: "Skip it, feeling nervous", good: "a",
    ok: "Plan followed. A+ setups are the ones that pay.", no: "Fear made you skip a valid setup. That's a leak too." },
  { s: "Your trade is losing and close to the stop loss.", a: "Move the stop further away", b: "Let the stop do its job", good: "b",
    ok: "Rule kept. The stop is there for this exact moment.", no: "Moving the stop turns small losses into big ones." },
  { s: "Three wins in a row. You feel unstoppable.", a: "Double my size", b: "Keep the same size", good: "b",
    ok: "Same size, same process. That's what pros do.", no: "That's overconfidence. It shows up in your Psychology Cost." },
  { s: "Choppy market, no setup all day. You're bored.", a: "Trade anyway", b: "Log “No Trade Today”", good: "b",
    ok: "Sitting out is a skill. It even keeps your streak.", no: "Boredom trades are one of the most common leaks." },
];

const LEVELS: [number, string][] = [[95, "Mind Master"], [85, "Calm Pro"], [70, "Disciplined"], [50, "Focused Trader"], [30, "Aware Trader"], [0, "Rookie Mind"]];
const TIME = 5000;
const N = 80;

type Phase = "intro" | "play" | "end";
type Verdict = { pick: "a" | "b" | null; right: boolean } | null;

function shuffle<T>(arr: T[]) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function HeroGame() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [order, setOrder] = useState<Moment[]>(MOMENTS);
  const [k, setK] = useState(0);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [shown, setShown] = useState(0);
  const [bad, setBad] = useState(false);

  const lineRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const shock = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // ── Live price line ──────────────────────────────────────────────────
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let p = 24512.4;
    const pts: number[] = [];
    for (let i = 0; i < N; i++) { p += (Math.random() - 0.48) * 6; pts.push(p); }
    const draw = () => {
      const lo = Math.min(...pts), hi = Math.max(...pts), span = Math.max(hi - lo, 1);
      const d = pts.map((v, i) => `${i ? "L" : "M"}${((i / (N - 1)) * 400).toFixed(1)} ${(140 - ((v - lo) / span) * 125).toFixed(1)}`).join(" ");
      lineRef.current?.setAttribute("d", d);
      lineRef.current?.setAttribute("stroke", shock.current < 0 ? "#f87171" : "#4ade80");
      areaRef.current?.setAttribute("d", `${d} L400 150 L0 150 Z`);
      const el = priceRef.current;
      if (el) {
        el.textContent = pts[N - 1].toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        el.dataset.dir = pts[N - 1] >= pts[N - 2] ? "up" : "down";
      }
    };
    draw();
    if (reduce) return;
    const id = setInterval(() => {
      let m = (Math.random() - 0.48) * 6;
      if (shock.current) {
        m += shock.current;
        shock.current *= 0.82;
        if (Math.abs(shock.current) < 0.5) shock.current = 0;
      }
      pts.push(pts[N - 1] + m);
      pts.shift();
      draw();
    }, 140);
    return () => clearInterval(id);
  }, []);

  // ── Timer bar for the current moment ────────────────────────────────
  const answered = useRef(false);
  const answer = useCallback((pick: "a" | "b" | null) => {
    if (answered.current) return;
    answered.current = true;
    clearTimeout(timer.current);
    const right = pick !== null && pick === order[k].good;
    if (right) { setScore((s) => s + 1); shock.current = 4; }
    else { setMisses((m) => m + 1); shock.current = -9; setBad(true); setTimeout(() => setBad(false), 450); }
    setVerdict({ pick, right });
  }, [order, k]);

  useEffect(() => {
    if (phase !== "play" || verdict) return;
    const bar = barRef.current;
    if (bar) {
      bar.style.transition = "none";
      bar.style.transform = "scaleX(1)";
      void bar.offsetWidth;
      bar.style.transition = `transform ${TIME}ms linear`;
      bar.style.transform = "scaleX(0)";
    }
    timer.current = setTimeout(() => answer(null), TIME);
    return () => clearTimeout(timer.current);
  }, [phase, k, verdict, answer]);

  // ── Move on after the feedback has been read ────────────────────────
  useEffect(() => {
    if (!verdict) return;
    const id = setTimeout(() => {
      if (k + 1 < order.length) { answered.current = false; setK(k + 1); setVerdict(null); }
      else setPhase("end");
    }, 1700);
    return () => clearTimeout(id);
  }, [verdict, k, order.length]);

  const pct = Math.round((score / MOMENTS.length) * 100);

  // ── Count the final score up ────────────────────────────────────────
  useEffect(() => {
    if (phase !== "end") return;
    let n = 0;
    let raf = 0;
    const up = () => { n = Math.min(pct, n + 3); setShown(n); if (n < pct) raf = requestAnimationFrame(up); };
    raf = requestAnimationFrame(up);
    return () => cancelAnimationFrame(raf);
  }, [phase, pct]);

  function start() {
    answered.current = false;
    setOrder(shuffle(MOMENTS));
    setK(0); setScore(0); setMisses(0); setVerdict(null); setShown(0);
    setPhase("play");
  }

  const q = order[k];
  const level = LEVELS.find(([min]) => pct >= min)![1];
  const btnClass = (id: "a" | "b") =>
    verdict && verdict.pick === id ? (verdict.right ? h.gGood : h.gBad) : undefined;

  return (
    <div className={`${h.game} ${bad ? h.gShake : ""}`}>
      <div className={h.gTop}>
        <span className={h.gLive}><i aria-hidden="true" />NIFTY · live</span>
        <span className={h.gPrice} ref={priceRef}>24,512.40</span>
        <span className={h.gScore}>Discipline <b>{phase === "intro" ? "—" : pct}</b></span>
      </div>
      <svg className={h.gChart} viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#16a34a" stopOpacity=".25" />
            <stop offset="1" stopColor="#16a34a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path ref={areaRef} fill="url(#gFill)" />
        <path ref={lineRef} fill="none" stroke="#4ade80" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className={h.gPanel} aria-live="polite">
        {phase === "intro" && (
          <div className={h.gView} key="intro">
            <small className={h.gKicker}>30-second challenge</small>
            <h2 className={h.gTitle}>Can you trade with discipline?</h2>
            <p className={h.gText}>Six real trading moments. Five seconds each. Pick what you’d actually do.</p>
            <button className={h.btnP} type="button" onClick={start}>Start the challenge</button>
          </div>
        )}

        {phase === "play" && (
          <div className={h.gView} key={`q${k}`}>
            <div className={h.gMeta}>
              <span>{k + 1} / {MOMENTS.length}</span>
              <span className={h.gTimer}><i ref={barRef} /></span>
            </div>
            <p className={h.gSit}>{q.s}</p>
            <div className={h.gBtns}>
              <button type="button" className={btnClass("a")} disabled={!!verdict} onClick={() => answer("a")}>{q.a}</button>
              <button type="button" className={btnClass("b")} disabled={!!verdict} onClick={() => answer("b")}>{q.b}</button>
            </div>
            <p className={h.gFeed}>
              {verdict === null ? "" : verdict.pick === null
                ? "Time’s up. Hesitation is a habit too."
                : verdict.right ? <><b className={h.gOk}>✓</b> {q.ok}</> : <span className={h.gNo}>{q.no}</span>}
            </p>
          </div>
        )}

        {phase === "end" && (
          <div className={h.gView} key="end">
            <small className={h.gKicker}>Your discipline score</small>
            <strong className={h.gFinal}>{shown}</strong>
            <b className={h.gLevel}>{level}</b>
            <p className={h.gText}>
              {misses
                ? `You slipped on ${misses} of 6. In the app, your coach spots these in your real trades and shows what each one costs.`
                : "A clean run. Now see how your real trades compare."}
            </p>
            <div className={h.gEndBtns}>
              <a className={h.btnP} href="#waitlist">Get your real score →</a>
              <button className={h.btnS} type="button" onClick={start}>Play again</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
