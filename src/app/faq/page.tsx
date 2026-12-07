import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { NextPages, PageHero } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { CONTACT_EMAIL, absoluteUrl, jsonLd } from "@/data/brand";
import { faqItems } from "@/data/faq";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/faq";
const title = "FAQ — AI Discipline Coach, Mind Score, Markets, Plans | Edgecipline";
const description =
  "Answers about Edgecipline, the AI Discipline Coach: what it is, Mind Score and Leak Scan, Forex and Indian market support, screenshot logging, the AI Coach and Trading DNA, signals vs coaching, privacy, the four plans and launch timing.";

export const metadata = pageMeta({ path, title, description });

const graph = pageGraph({
  path,
  title,
  description,
  crumb: "FAQ",
  type: "FAQPage",
});
Object.assign(graph["@graph"][0] as Record<string, unknown>, {
  mainEntity: faqItems.map((it) => ({
    "@type": "Question",
    "@id": `${absoluteUrl(path)}#${it.id}`,
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
});

export default function FaqPage() {
  return (
    <SiteShell launchCta="03">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="FAQ"
        title={["Questions,", "answered plainly."]}
        lede={<p>What Edgecipline is, which markets and brokers it supports, how extraction and the AI Coach work, what it will never do, and what it costs.</p>}
        ctas={false}
        chips={[`${faqItems.length} answers`, "Search or filter by topic"]}
        aside={
          <div className={p.asideCard}>
            <p className={p.asideKicker}>Most asked</p>
            <ul className={p.askList}>
              {["what-is-edgecipline", "signals", "free-plan", "how-much-does-it-cost", "mind-score", "when-will-it-launch"]
                .map((id) => faqItems.find((f) => f.id === id))
                .filter((f): f is (typeof faqItems)[number] => !!f)
                .map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.q}<span aria-hidden="true">→</span></a></li>)}
            </ul>
          </div>
        }
      />

      <section className={`${s.section} ${s.ink2}`} id="questions" aria-label="All questions" style={{ paddingTop: 32 }}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={`${s.splitHead} ${s.stickyHead}`}>
            <p className={s.label}><span className={s.labelNum}>§02</span><span className={s.labelRule} aria-hidden="true" /><span>Still need help?</span></p>
            <ul className={p.channels}>
              <li>
                <Mail size={20} aria-hidden="true" />
                <strong>Email</strong>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <MessageCircle size={20} aria-hidden="true" />
                <strong>Contact form</strong>
                <span>Questions, partnerships or press — <Link href="/contact" style={{ color: "var(--green)" }}>write to us</Link>.</span>
              </li>
            </ul>
          </div>
          <div><FaqBrowser /></div>
        </div>
      </section>

      <NextPages
        links={[
          ["How It Works", "The workflow, step by step", "/how-it-works"],
          ["Pricing", "Free and Pro", "/pricing"],
          ["Contact", "Talk to the team", "/contact"],
        ]}
      />
    </SiteShell>
  );
}
