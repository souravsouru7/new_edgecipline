"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import h from "./home.module.css";

/**
 * "P&L without mistakes" (PRD v4.0 §9.19) as a full-width chart: what an
 * example trader made, and the same trades minus the emotional ones. The gap
 * between the lines is what emotions cost. Example data, labelled as such.
 */

const TAGS: Record<number, string> = { 6: "Revenge", 11: "FOMO", 15: "No stop loss", 19: "Revenge", 24: "FOMO", 28: "Overconfident", 33: "Revenge", 37: "FOMO" };
const PLAN = [900, -600, 1400, 700, -500, 1100, 0, 800, -700, 1300, 600, 0, 900, -400, 1000, 0, 700, 1200, -500, 0, 900, 600, -300, 1100, 0, 800, 500, -600, 0, 1000, 700, -400, 900, 0, 1200, 600, -500, 0, 800, 1000];
const HIT: Record<number, number> = { 6: -2400, 11: -1650, 15: -2100, 19: -2900, 24: -1300, 28: -1850, 33: -2600, 37: -1500 };
const W = 1000, H = 300, PAD = 30;

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

export function GapChart() {
  const data = useMemo(() => {
    const trades = PLAN.map((v, i) => (i in HIT ? HIT[i] : v));
    let a = 0, c = 0;
    const real = [0], clean = [0];
    trades.forEach((v, i) => { a += v; c += i in HIT ? 0 : v; real.push(a); clean.push(c); });
    const min = Math.min(...real, 0), max = Math.max(...clean);
    const X = (i: number) => (i / trades.length) * W;
    const Y = (v: number) => H - PAD - ((v - min) / (max - min)) * (H - PAD * 2);
    const line = (pts: number[]) => pts.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");
    const back = real.map((_, i) => real.length - 1 - i).map((i) => `L${X(i).toFixed(1)} ${Y(real[i]).toFixed(1)}`).join(" ");
    return {
      trades, real, clean,
      gap: clean[clean.length - 1] - real[real.length - 1],
      realD: line(real), cleanD: line(clean), areaD: `${line(clean)} ${back} Z`,
      tags: Object.entries(TAGS).map(([i, name]) => {
        const n = +i + 1;
        return { name, n, left: (X(n) / W) * 100, top: (Y(real[n]) / H) * 100, at: n / trades.length };
      }),
    };
  }, []);

  const plotRef = useRef<HTMLDivElement>(null);
  const realRef = useRef<SVGPathElement>(null);
  const cleanRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [filled, setFilled] = useState(false);
  const [gapShown, setGapShown] = useState(0);
  const [cursor, setCursor] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const raf = useRef(0);

  // Start when scrolled into view; replay on demand.
  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun((r) => r || 1); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    const r = realRef.current, c = cleanRef.current;
    if (!r || !c) return;
    const lenR = r.getTotalLength(), lenC = c.getTotalLength();
    const set = (p: number, q: number) => {
      r.style.strokeDasharray = `${lenR}`; r.style.strokeDashoffset = `${lenR * (1 - p)}`;
      c.style.strokeDasharray = `${lenC}`; c.style.strokeDashoffset = `${lenC * (1 - q)}`;
      setProgress(p);
    };
    cancelAnimationFrame(raf.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const D1 = 2600, D2 = 1500, D3 = 1300;
    let t0 = -1;
    const tick = (t: number) => {
      if (reduce) { set(1, 1); setFilled(true); setGapShown(data.gap); return; }
      if (t0 < 0) { t0 = t; setFilled(false); setGapShown(0); }
      const e = t - t0;
      set(ease(Math.min(1, e / D1)), ease(Math.min(1, Math.max(0, (e - D1 + 200) / D2))));
      if (e > D1 + D2 - 200) {
        setFilled(true);
        const k = Math.min(1, (e - (D1 + D2 - 200)) / D3);
        setGapShown(data.gap * ease(k));
        if (k >= 1) return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [run, data.gap]);

  function scrub(clientX: number) {
    const el = plotRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - r.left, 0), r.width);
    setCursor(Math.min(data.trades.length, Math.max(1, Math.round((x / r.width) * data.trades.length))));
  }

  const i = cursor;
  const v = i ? data.trades[i - 1] : 0;
  const tag = i ? TAGS[i - 1] : undefined;

  return (
    <figure className={`${h.gap} ${filled ? h.gapFilled : ""}`} aria-label="Example chart: a trader's P&L compared with the same trades minus the emotional ones">
      <div className={`${h.wrap} ${h.gapHead}`}>
        <div className={h.legend}>
          <span><i className={h.lgDark} />What you made</span>
          <span><i className={h.lgGreen} />Without your emotional trades</span>
          <span><i className={h.lgTag} />Emotional trade</span>
        </div>
        <button className={h.replay} type="button" onClick={() => setRun((r) => r + 1)}>↻ Replay</button>
      </div>
      <div
        className={h.plot}
        ref={plotRef}
        onPointerMove={(e) => scrub(e.clientX)}
        onPointerDown={(e) => scrub(e.clientX)}
        onPointerLeave={() => setCursor(null)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <path className={h.area} d={data.areaD} />
          <path className={h.clean} ref={cleanRef} d={data.cleanD} style={{ strokeDasharray: 4000, strokeDashoffset: 4000 }} />
          <path className={h.real} ref={realRef} d={data.realD} style={{ strokeDasharray: 4000, strokeDashoffset: 4000 }} />
        </svg>
        <div className={h.tags} aria-hidden="true">
          {data.tags.map((t) => (
            <div key={t.n} className={`${h.tag} ${progress >= t.at ? h.tagOn : ""}`} style={{ left: `${t.left}%`, top: `${t.top}%` }}>
              <i /><span>{t.name}</span>
            </div>
          ))}
        </div>
        {i && (
          <div className={h.cursor} style={{ left: `${(i / data.trades.length) * 100}%` }}>
            <span className={`${h.tip} ${i / data.trades.length > 0.7 ? h.tipLeft : ""}`}>
              Trade {i} · {v >= 0 ? "+" : "−"}₹{fmt(Math.abs(v))}
              <br />{tag ? <b className={h.tipTag}>{tag}</b> : "Followed plan"}
              <br />Gap so far: ₹{fmt(data.clean[i] - data.real[i])}
            </span>
          </div>
        )}
        <div className={h.callout}>
          <small>The gap is what your emotions cost</small>
          <strong>₹{fmt(gapShown)}</strong>
          <small>over 40 trades · Example data</small>
        </div>
      </div>
      <figcaption className={`${h.wrap} ${h.gapCap}`}>
        Edgecipline’s <b>P&amp;L without mistakes</b> shows this for your own trades. Hover or drag along the line to read each trade.
      </figcaption>
    </figure>
  );
}
