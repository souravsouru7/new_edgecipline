import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SiteShell } from "@/components/site/SiteShell";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";

/**
 * The page shared by `not-found.tsx` and `error.tsx`: the full site shell with
 * real navigation and a short list of ways onward, so a visitor (or crawler)
 * that lands on a dead URL never hits a dead end. Next adds `noindex` to the
 * 404 itself.
 *
 * `children` is the actions row, so the error boundary can put a retry button
 * where the 404 puts its links.
 */

/** Where to go instead. Short, and only routes that exist. */
const DESTINATIONS = [
  ["/features", "Features", "Every capability, explained."],
  ["/how-it-works", "How It Works", "From screenshot to coaching."],
  ["/pricing", "Pricing", "Free for life, and Pro."],
  ["/faq", "FAQ", "Questions, answered plainly."],
  ["/about", "About", "Why Edgecipline exists."],
  ["/contact", "Contact", "Reach the team directly."],
] as const;

export function StatusPage({
  code,
  title,
  lede,
  children,
  showLinks = true,
}: {
  code: string;
  title: string;
  lede: string;
  children?: ReactNode;
  showLinks?: boolean;
}) {
  return (
    <SiteShell launchCta={false}>
      <section className={`${s.hero} ${p.pageHero}`} id="top" aria-labelledby="status-title">
        <div className={s.wrap}>
          <p className={s.kicker}><span className={s.pulse} aria-hidden="true" />{code}</p>
          <h1 id="status-title" className={p.pageTitle}>{title}</h1>
          <p className={p.pageLede}>{lede}</p>
          <div className={s.ctaRow}>{children}</div>
        </div>
      </section>
      {showLinks && (
        <section className={`${s.section} ${s.ink2}`} aria-labelledby="status-links-title">
          <div className={s.wrap}>
            <h2 id="status-links-title" className={s.label}><span className={s.labelNum}>§</span><span className={s.labelRule} aria-hidden="true" /><span>Try one of these</span></h2>
            <ul className={s.indexGrid}>
              {DESTINATIONS.map(([href, label, blurb], i) => (
                <li key={href}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong><Link href={href} style={{ textDecoration: "none" }}>{label} <ArrowUpRight size={13} aria-hidden="true" style={{ color: "var(--green)" }} /></Link></strong>
                  <p>{blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </SiteShell>
  );
}

/** Button classes for the actions row. */
export const statusStyles = { stPrimary: s.btn, stGhost: s.btnGhost, stDigest: p.statusDigest } as const;
