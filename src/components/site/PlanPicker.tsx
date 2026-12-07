"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { plans } from "@/data/home";
import p from "./pages.module.css";

/** Pricing hero aside: pick what you want from the coach, see the plan that fits. */
const GOALS = [
  { id: "free", label: "Just try it" },
  { id: "starter", label: "Build the habit" },
  { id: "pro", label: "Fix my leaks" },
  { id: "elite", label: "Full coaching" },
] as const;

export function PlanPicker() {
  const [pick, setPick] = useState<(typeof GOALS)[number]["id"]>("pro");
  const plan = plans.find((x) => x.id === pick)!;
  return (
    <div className={p.asideCard}>
      <p className={p.asideKicker}>Which plan fits you?</p>
      <p className={p.asideQ}>What do you want from your coach?</p>
      <div className={p.pickRow} role="radiogroup" aria-label="Your goal">
        {GOALS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="radio"
            aria-checked={pick === g.id}
            className={pick === g.id ? p.pickOn : undefined}
            onClick={() => setPick(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className={`${p.pickResult} ${plan.featured ? p.pickPro : ""}`} key={plan.id} aria-live="polite">
        <div className={p.pickHead}>
          <span>{plan.name}{plan.featured && <em>Recommended</em>}</span>
          <strong>{plan.price}<small> {plan.term}</small></strong>
        </div>
        <p className={p.pickFor}>{plan.forWho}</p>
        <ul>{plan.lines.slice(0, 4).map((l) => <li key={l}><Check size={15} aria-hidden="true" />{l}</li>)}</ul>
        <a className={p.pickCta} href="#compare">Compare all four plans →</a>
      </div>
    </div>
  );
}
