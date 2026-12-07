import { ArrowRight, Check } from "lucide-react";

import { plans } from "@/data/home";
import s from "./site.module.css";

/** The four plan cards (PRD v4.0 §8.1), shared by the homepage and /pricing. */
export function PlanCards({ cta = false }: { cta?: boolean }) {
  return (
    <div className={s.planGrid}>
      {plans.map((pl) => (
        <article
          key={pl.id}
          className={`${s.plan} ${pl.featured ? s.planPro : ""}`}
          aria-labelledby={`plan-${pl.id}`}
          data-anim="rise"
        >
          <p className={s.planName} id={`plan-${pl.id}`}>
            {pl.name}
            {pl.featured && <span className={s.planBadge}>Recommended</span>}
          </p>
          <p className={s.planFor}>{pl.forWho}</p>
          <p className={s.planPrice}>{pl.price}<span>{pl.term}</span></p>
          <ul>{pl.lines.map((l) => <li key={l}><Check size={14} aria-hidden="true" />{l}</li>)}</ul>
          {cta && pl.id !== "free" && (
            <a className={pl.featured ? s.btn : s.btnGhost} href="#waitlist" style={{ marginTop: 20, width: "100%", whiteSpace: "nowrap" }}>
              Notify me at launch <ArrowRight size={16} aria-hidden="true" />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
