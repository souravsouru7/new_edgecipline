"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

import t from "./tools.module.css";

const CURRENCIES = {
  INR: { symbol: "₹", locale: "en-IN", label: "₹ INR", hint: "Indian markets" },
  USD: { symbol: "$", locale: "en-US", label: "$ USD", hint: "Forex" },
} as const;
type Currency = keyof typeof CURRENCIES;

const MAX_TRADES = 500;
const MAX_LOSS = 10_000_000;

function parse(value: string, max: number): { n: number; error: string | null } {
  if (value.trim() === "") return { n: 0, error: null };
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return { n: 0, error: "Enter a number of zero or more." };
  if (n > max) return { n: 0, error: `Enter a value up to ${max.toLocaleString("en-IN")}.` };
  return { n, error: null };
}

/**
 * A number that tweens to its new value. The visible digits are decorative
 * (aria-hidden); screen readers get the final figure once, from the sr-only
 * copy inside the polite live region.
 */
function Tween({ value, format }: { value: number | null; format: (n: number) => string }) {
  const el = useRef<HTMLSpanElement>(null);
  const from = useRef(value ?? 0);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (value === null) { node.textContent = "—"; return; }
    const start = from.current;
    from.current = value;
    if (start === value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = format(value);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 650);
      const eased = 1 - Math.pow(1 - p, 4);
      node.textContent = format(Math.round(start + (value - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, format]);

  const text = value === null ? "—" : format(value);
  return (
    <>
      <span ref={el} aria-hidden="true">{text}</span>
      <span className={t.srOnly}>{text}</span>
    </>
  );
}

/**
 * Trading Mistake Cost Calculator (Blueprint §5.3).
 *
 * Plain arithmetic on the visitor's own estimates:
 *   monthly = trades per month × average loss per trade
 *   yearly  = monthly × 12
 * Nothing is predicted, stored or sent anywhere.
 */
function useFormatter(locale: string, currency: Currency) {
  return useMemo(() => {
    const nf = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 });
    return (n: number) => nf.format(n);
  }, [locale, currency]);
}

export function MistakeCalculator() {
  const id = useId();
  const [currency, setCurrency] = useState<Currency>("INR");
  const [trades, setTrades] = useState("6");
  const [loss, setLoss] = useState("1500");

  const tradesIn = parse(trades, MAX_TRADES);
  const lossIn = parse(loss, MAX_LOSS);
  const valid = !tradesIn.error && !lossIn.error;
  const monthly = valid ? tradesIn.n * lossIn.n : 0;
  const yearly = monthly * 12;

  const c = CURRENCIES[currency];
  const fmt = useFormatter(c.locale, currency);

  return (
    <div className={`${t.tool} ${t.calc}`}>
      <form className={t.calcInputs} onSubmit={(e) => e.preventDefault()} noValidate>
        <fieldset className={t.segment}>
          <legend>Currency</legend>
          {(Object.keys(CURRENCIES) as Currency[]).map((key) => (
            <label key={key} data-checked={currency === key || undefined}>
              <input type="radio" name={`${id}-cur`} checked={currency === key} onChange={() => setCurrency(key)} />
              {CURRENCIES[key].label}
              <small>{CURRENCIES[key].hint}</small>
            </label>
          ))}
        </fieldset>

        <div className={t.field}>
          <label htmlFor={`${id}-trades`}>Emotional or rule-breaking trades per month</label>
          <input
            id={`${id}-trades`}
            inputMode="numeric"
            type="number"
            min={0}
            max={MAX_TRADES}
            step={1}
            value={trades}
            onChange={(e) => setTrades(e.target.value)}
            aria-invalid={!!tradesIn.error}
            aria-describedby={tradesIn.error ? `${id}-trades-err` : `${id}-trades-hint`}
          />
          {tradesIn.error
            ? <p className={t.fieldError} id={`${id}-trades-err`}>{tradesIn.error}</p>
            : <p className={t.fieldHint} id={`${id}-trades-hint`}>Your own estimate — FOMO entries, revenge trades, skipped stop losses, broken rules.</p>}
        </div>

        <div className={t.field}>
          <label htmlFor={`${id}-loss`}>Average loss on one of those trades ({c.symbol})</label>
          <input
            id={`${id}-loss`}
            inputMode="decimal"
            type="number"
            min={0}
            max={MAX_LOSS}
            step="any"
            value={loss}
            onChange={(e) => setLoss(e.target.value)}
            aria-invalid={!!lossIn.error}
            aria-describedby={lossIn.error ? `${id}-loss-err` : undefined}
          />
          {lossIn.error && <p className={t.fieldError} id={`${id}-loss-err`}>{lossIn.error}</p>}
        </div>
      </form>

      <div className={t.calcOut} aria-live="polite">
        <p className={t.calcFormula}>
          {tradesIn.n.toLocaleString(c.locale)} trades × {fmt(lossIn.n)}
        </p>
        <dl className={t.calcTotals}>
          <div>
            <dt>Estimated per month</dt>
            <dd><Tween value={valid ? monthly : null} format={fmt} /></dd>
          </div>
          <div>
            <dt>Estimated per year <small>(× 12)</small></dt>
            <dd className={t.calcBig}><Tween value={valid ? yearly : null} format={fmt} /></dd>
          </div>
        </dl>
        <p className={t.disclaimer}>
          An illustrative estimate calculated only from the numbers you entered. It is not a prediction, not a verified
          loss, and not a promise that Edgecipline will recover any money. In the app, Psychology Cost uses your actual
          recorded trades instead of estimates.
        </p>
      </div>
    </div>
  );
}
