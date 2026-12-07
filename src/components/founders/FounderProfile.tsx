import Image from "next/image";
import Link from "next/link";

import { NextPages, PageHero, Section } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { LEGAL_NAME, PRODUCT_DEFINITION, jsonLd } from "@/data/brand";
import { FOUNDERS_PATH, type Founder, founderPath, otherFounder, personId } from "@/data/founders";
import { pageGraph, pageMeta } from "@/lib/page-meta";

/** Metadata for /founders/<slug>: unique title, description, canonical, OG profile. */
export function founderMeta(f: Founder) {
  return pageMeta({
    path: founderPath(f),
    title: f.seo.title,
    description: f.seo.description,
    profile: { firstName: f.givenName },
  });
}

/**
 * A founder profile page.
 *
 * Structured data: a ProfilePage whose `mainEntity` is the Person node
 * defined once in the sitewide graph (app/layout.tsx), referenced by `@id`
 * rather than restated, plus a three-level BreadcrumbList
 * (Home → Founders → name). The Person carries `worksFor` the Organization,
 * and the Organization lists both founders, so the relationship is stated in
 * both directions.
 *
 * Fully server-rendered; the only client code is the shared motion layer.
 */
export function FounderProfile({ founder: f }: { founder: Founder }) {
  const other = otherFounder(f);
  const path = founderPath(f);
  const graph = pageGraph({
    path,
    title: f.seo.title,
    description: f.seo.description,
    crumb: f.name,
    type: "ProfilePage",
    parents: [["Founders", FOUNDERS_PATH]],
  });
  const page = graph["@graph"][0] as Record<string, unknown>;
  page.mainEntity = { "@id": personId(f) };
  page.about = { "@id": personId(f) };

  return (
    <SiteShell launchCta="05">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <PageHero
        crumbs={[["Home", "/"], ["Founders", FOUNDERS_PATH], [f.name]]}
        label={`Co-Founder of Edgecipline`}
        title={[f.name]}
        lede={
          <>
            <p>
              <strong>{f.name}</strong> is a co-founder of {LEGAL_NAME} and its {f.jobTitle}. He leads {f.leads} at{" "}
              <Link href="/">Edgecipline</Link>, the AI discipline coach and trading journal for retail traders.
            </p>
          </>
        }
        ctas={false}
        chips={[f.jobTitle, LEGAL_NAME, f.scope]}
        aside={
          <Image
            className={`${p.portrait} ${p.profilePortrait}`}
            src={f.image.src}
            width={f.image.width}
            height={f.image.height}
            sizes="(max-width: 900px) 100vw, 440px"
            alt={`Portrait of ${f.name}, ${f.jobTitle} at Edgecipline`}
            priority
          />
        }
      />

      {/* ── 02 Biography ─────────────────────────────────────────────── */}
      <Section id="biography" n="02" tone="ink2" layout="split" label="Biography" title={["About", f.name]}>
        <div className={p.profileBody}>
          {f.longBio.map((t) => (
            <p key={t} data-anim="rise">{t}</p>
          ))}
        </div>
        <dl className={p.profileFacts}>
          <div><dt>Name</dt><dd>{f.name}</dd></div>
          <div><dt>Role</dt><dd>{f.jobTitle}</dd></div>
          <div><dt>Company</dt><dd><Link href="/about">{LEGAL_NAME}</Link></dd></div>
          <div><dt>Leads</dt><dd>{f.leads.charAt(0).toUpperCase() + f.leads.slice(1)}</dd></div>
          <div><dt>Co-founder</dt><dd><Link href={founderPath(other)}>{other.name}</Link>, {other.jobTitle}</dd></div>
          {f.profiles.length > 0 && (
            <div>
              <dt>Profiles</dt>
              <dd>
                {f.profiles.map((pr, i) => (
                  <span key={pr.href}>
                    {i > 0 && " · "}
                    <a href={pr.href} target="_blank" rel="noopener noreferrer">{f.name} on {pr.label}</a>
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </Section>

      {/* ── 03 Responsibilities and expertise ───────────────────────── */}
      <Section id="role" n="03" label="Role at Edgecipline" title={[`What ${f.givenName} owns:`, f.scope.toLowerCase() + "."]}>
        <div className={p.twoCol}>
          <div>
            <h3 className={p.colHead}>Responsibilities</h3>
            <ul className={s.plainList}>
              {f.responsibilities.map((x) => <li key={x} data-anim="rise">{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className={p.colHead}>Areas of expertise</h3>
            <ul className={s.plainList}>
              {f.expertise.map((x) => <li key={x} data-anim="rise">{x}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 04 The company and the other co-founder ─────────────────── */}
      <Section
        id="company"
        n="04"
        tone="paper"
        layout="split"
        label="The company"
        title={["Edgecipline", "Private Limited."]}
        lead={<p>{PRODUCT_DEFINITION}</p>}
      >
        <ul className={s.plainList}>
          <li data-anim="rise">
            <strong>What Edgecipline does</strong> — read <Link href="/how-it-works">how the Edgecipline trading journal works</Link>, from broker screenshot to coaching, or see <Link href="/features">every Edgecipline feature</Link>.
          </li>
          <li data-anim="rise">
            <strong>Why it exists</strong> — the problem, mission and product principles are on <Link href="/about">About Edgecipline</Link>.
          </li>
          <li data-anim="rise">
            <strong>Co-founder</strong> — <Link href={founderPath(other)}>{other.name}, {other.jobTitle}</Link>, leads {other.leads}.
          </li>
          <li data-anim="rise">
            <strong>Both founders</strong> — <Link href={FOUNDERS_PATH}>the founders of Edgecipline</Link>.
          </li>
        </ul>
      </Section>

      <NextPages
        links={[
          [other.name, `Co-Founder profile`, founderPath(other)],
          ["About Edgecipline", "Mission and company", "/about"],
          ["How It Works", "The trading journal, end to end", "/how-it-works"],
        ]}
      />
    </SiteShell>
  );
}
