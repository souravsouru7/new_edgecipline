"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { faqCategories, faqItems, type FaqCategory } from "@/data/faq";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";

/**
 * Search + category filter over native <details> answers.
 *
 * Everything is always rendered; filtering toggles `hidden`, so every answer
 * is in the HTML for crawlers and in-page find, and the FAQPage data the
 * server emits never describes a question the page does not show. A question
 * deep-linked by hash (`/faq#what-is-trading-dna`) opens on load.
 */
export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<FaqCategory | null>(null);
  const searchId = useId();

  const needle = query.trim().toLowerCase();
  const matched = useMemo(
    () =>
      new Set(
        faqItems
          .filter((it) => !needle || `${it.q} ${it.a} ${it.category}`.toLowerCase().includes(needle))
          .filter((it) => !active || it.category === active)
          .map((it) => it.id),
      ),
    [needle, active],
  );

  useEffect(() => {
    const open = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const el = hash ? document.getElementById(hash) : null;
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div>
      <div className={p.faqTools}>
        <label htmlFor={searchId} className={s.srOnly}>Search the FAQ</label>
        <div className={p.search}>
          <Search size={18} aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            placeholder="Search questions — e.g. Zerodha, free plan, signals"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>
          )}
        </div>
        <div className={p.catChips} role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={active === null} onClick={() => setActive(null)}>All</button>
          {faqCategories.map((c) => (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(active === c ? null : c)}>{c}</button>
          ))}
        </div>
        <p className={s.srOnly} role="status" aria-live="polite">{matched.size} questions shown</p>
      </div>

      {faqCategories.map((cat) => {
        const items = faqItems.filter((it) => it.category === cat);
        const visible = items.some((it) => matched.has(it.id));
        return (
          <section key={cat} className={p.faqGroup} hidden={!visible} aria-labelledby={`cat-${cat.replace(/\W+/g, "-")}`}>
            <h2 id={`cat-${cat.replace(/\W+/g, "-")}`} className={p.faqCat}>{cat}</h2>
            <div className={s.faq}>
              {items.map((it) => (
                <details key={it.id} id={it.id} hidden={!matched.has(it.id)}>
                  <summary>{it.q}<span aria-hidden="true" /></summary>
                  <p>{it.a}</p>
                </details>
              ))}
            </div>
          </section>
        );
      })}

      {matched.size === 0 && (
        <p className={p.note} style={{ display: "block" }}>
          No questions match “{query}”. Try another word, or ask us on the <a href="/contact" style={{ color: "var(--green)" }}>contact page</a>.
        </p>
      )}
    </div>
  );
}
