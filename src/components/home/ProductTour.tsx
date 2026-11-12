"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { tourStops } from "@/data/home";
import { DemoTag, ScreenSlot } from "./ui";
import t from "./tools.module.css";

/**
 * Interactive Product Tour (Blueprint §5.2): a WAI-ARIA tabs pattern with
 * roving focus (arrow keys, Home, End) plus previous/next controls.
 *
 * Each stop frames a real app screenshot. Until those are supplied the frame
 * is a labelled empty slot, and every sample value is tagged as illustrative.
 */
export function ProductTour() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicator = useRef<HTMLSpanElement>(null);

  // Slide the underline to the active tab (direct DOM write, no re-render).
  useEffect(() => {
    const place = () => {
      const tab = tabs.current[index];
      const bar = indicator.current;
      if (!tab || !bar) return;
      bar.style.width = `${tab.offsetWidth}px`;
      bar.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [index]);
  const stop = tourStops[index];
  const last = tourStops.length - 1;

  const select = (next: number, focus = false) => {
    const i = (next + tourStops.length) % tourStops.length;
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], true);
  };

  return (
    <div className={t.tour}>
      <div role="tablist" aria-label="Edgecipline product areas" aria-orientation="horizontal" className={t.tabs} onKeyDown={onKeyDown}>
        {tourStops.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            type="button"
            id={`tour-tab-${item.id}`}
            aria-selected={i === index}
            aria-controls={`tour-panel-${item.id}`}
            tabIndex={i === index ? 0 : -1}
            className={t.tab}
            onClick={() => select(i)}
          >
            <span className={t.tabNum}>{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </button>
        ))}
        <span ref={indicator} className={t.tabIndicator} aria-hidden="true" />
      </div>

      <div
        role="tabpanel"
        id={`tour-panel-${stop.id}`}
        aria-labelledby={`tour-tab-${stop.id}`}
        tabIndex={0}
        className={t.panel}
        key={stop.id}
      >
        <div className={t.panelScreen}>
          <div className={t.route}><span aria-hidden="true">●</span> app{stop.route}</div>
          <ScreenSlot screen={stop.screen} name={`${stop.label} — ${stop.route}`} sizes="(max-width: 900px) 100vw, 58vw" />
        </div>
        <div className={t.panelCopy}>
          <h3>{stop.label}</h3>
          <p className={t.panelSummary}>{stop.summary}</p>
          <ol className={t.callouts}>
            {stop.callouts.map((c, i) => (
              <li key={c}><span aria-hidden="true">{i + 1}</span>{c}</li>
            ))}
          </ol>
          {/* Sample values only stand in while the real screen is missing. */}
          {!stop.screen && (
            <div className={t.sample}>
              <DemoTag />
              <dl>
                {stop.sample.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          )}
          {stop.note && <p className={t.note}>{stop.note}</p>}
          <div className={t.actions}>
            <button type="button" className={t.ghost} onClick={() => select(index - 1)}>
              <ArrowLeft size={16} aria-hidden="true" /> {tourStops[(index - 1 + tourStops.length) % tourStops.length].label}
            </button>
            <button type="button" className={t.primary} onClick={() => select(index + 1)}>
              {tourStops[(index + 1) % tourStops.length].label} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
