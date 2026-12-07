import Link from "next/link";
import { ArrowUpRight, Building2, LifeBuoy, Mail, MessageCircle, Share2 } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/site/CopyEmail";
import { NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { ORGANIZATION_ID, jsonLd } from "@/data/brand";
import { CONTACT_EMAIL, INTRO, RESPONSE_TIME, WHATSAPP_URL, company, socials } from "@/data/contact";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/contact";
const title = "Contact & Support | Edgecipline";
const description =
  "Contact Edgecipline Private Limited: email support@edgecipline.com or send a message about the product, launch updates, pricing, partnerships or press. We reply within 24–48 hours on business days.";

export const metadata = pageMeta({ path, title, description });

const graph = pageGraph({ path, title, description, crumb: "Contact", type: "ContactPage" });
Object.assign(graph["@graph"][0] as Record<string, unknown>, { about: { "@id": ORGANIZATION_ID }, mainEntity: { "@id": ORGANIZATION_ID } });

const resources = [
  ["FAQ", "Answers about markets, extraction, the AI Coach, pricing and privacy.", "/faq"],
  ["How it works", "The workflow from screenshot to coaching, step by step.", "/how-it-works"],
  ["Privacy Policy", "What is collected, why, and how it is stored.", "/privacy"],
  ["Account deletion", "How to permanently delete your account and data.", "/delete-account"],
] as const;

export default function ContactPage() {
  return (
    <SiteShell launchCta="04">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        label="Contact & support"
        title={["We read", "every message."]}
        lede={<p>{INTRO}</p>}
        ctas={false}
        chips={["Reply in 24–48 hours", "Business days", company.country]}
        aside={
          <div className={p.asideCard}>
            <p className={p.asideKicker}>Fastest way to reach us</p>
            <CopyEmail email={CONTACT_EMAIL} />
            <p className={p.asideNote}>{RESPONSE_TIME}</p>
            <p className={p.asideKicker} style={{ marginTop: 8 }}>Follow along</p>
            <ul className={p.socialPills}>
              {socials.map((x) => <li key={x.id}><a href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a></li>)}
            </ul>
            <p className={p.asideNote}>{company.name} · {company.note}</p>
          </div>
        }
      />

      {/* ── 02 Channels + form ─────────────────────────────────────── */}
      <section className={`${s.section} ${s.ink2}`} id="reach-us" aria-labelledby="reach-title">
        <div className={`${s.wrap} ${s.split}`}>
          <div className={`${s.splitHead} ${s.stickyHead}`}>
            <p className={s.label} data-anim="label"><span className={s.labelNum}>§02</span><span className={s.labelRule} aria-hidden="true" /><span>Reach us</span></p>
            <h2 id="reach-title" className={s.h2} style={{ fontSize: "clamp(30px, 3.6vw, 52px)" }}>Pick the channel <em>that suits you.</em></h2>
            <ul className={p.channels} style={{ marginTop: 32 }}>
              <li>
                <Mail size={20} aria-hidden="true" />
                <strong>Email</strong>
                <span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · {RESPONSE_TIME}</span>
              </li>
              {WHATSAPP_URL && (
                <li>
                  <MessageCircle size={20} aria-hidden="true" />
                  <strong>WhatsApp</strong>
                  <span><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat with the team</a></span>
                </li>
              )}
              <li>
                <LifeBuoy size={20} aria-hidden="true" />
                <strong>Inside the app</strong>
                <span>Once you use Edgecipline, the help centre, support tickets and WhatsApp chat are built in.</span>
              </li>
              <li>
                <Share2 size={20} aria-hidden="true" />
                <strong>Social</strong>
                <span>
                  {socials.map((so, i) => (
                    <span key={so.id}>{i > 0 && " · "}<a href={so.href} target="_blank" rel="me noopener noreferrer">{so.label}</a></span>
                  ))}
                </span>
              </li>
              <li>
                <Building2 size={20} aria-hidden="true" />
                <strong>{company.name}</strong>
                <span>{company.country} · {company.note}</span>
              </li>
            </ul>
          </div>
          <div data-anim="rise"><ContactForm /></div>
        </div>
      </section>

      {/* ── 03 Help resources ──────────────────────────────────────── */}
      <Section id="help" n="03" label="Help resources" title={["Maybe it’s already", "answered."]}>
        <ul className={s.indexGrid}>
          {resources.map(([name, text, href], i) => (
            <li key={href} data-anim="rise">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong><Link href={href} style={{ textDecoration: "none" }}>{name} <ArrowUpRight size={13} aria-hidden="true" style={{ color: "var(--green)" }} /></Link></strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <NextPages
        links={[
          ["About", "Who we are", "/about"],
          ["FAQ", "Quick answers", "/faq"],
          ["Pricing", "Free and Pro", "/pricing"],
        ]}
      />
    </SiteShell>
  );
}
