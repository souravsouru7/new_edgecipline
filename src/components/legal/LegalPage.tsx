import Link from "next/link";
import { Mail } from "lucide-react";

import { renderMarkdown } from "./markdown";
import { PageHero } from "@/components/site/blocks";
import { SiteShell } from "@/components/site/SiteShell";
import p from "@/components/site/pages.module.css";
import s from "@/components/site/site.module.css";
import { CONTACT_EMAIL } from "@/data/contact";
import { legalDocs, type LegalDoc } from "@/data/legal";

/**
 * Shared page for /privacy, /terms and /delete-account.
 *
 * The documents are a small markdown subset rendered by `renderMarkdown`
 * (./markdown.tsx), which also returns the real headings — so the contents
 * list and section ids always agree with the text. Nothing here reformats or
 * summarises the document: legal text is the one place a helpful paraphrase
 * is a liability. Long-form text sits on the light paper surface for reading.
 */
export function LegalPage({ doc, graph }: { doc: LegalDoc; graph: string }) {
  const { blocks, headings } = renderMarkdown(doc.body);
  const others = legalDocs.filter((other) => other.slug !== doc.slug);

  return (
    <SiteShell launchCta={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />
      <PageHero
        label={doc.eyebrow}
        title={[doc.title]}
        lede={<p>{doc.description}</p>}
        ctas={false}
        chips={[`Last updated: ${doc.updated}`]}
        aside={
          <div className={p.asideCard}>
            <p className={p.asideKicker}>At a glance</p>
            <ul className={p.factRow}>
              <li><strong>{headings.length}</strong>Sections</li>
              <li><strong>{doc.updated}</strong>Last updated</li>
            </ul>
            <p className={p.asideNote}>Questions about this page? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </div>
        }
      />
      <section className={`${s.section} ${s.paper}`} aria-label={doc.title}>
        <div className={`${s.wrap} ${p.proseLayout}`}>
          <nav className={p.toc} aria-label="Contents">
            {headings.length > 1 && (
              <>
                <p>Contents</p>
                {headings.map((h) => <a key={h.id} href={`#${h.id}`}>{h.text}</a>)}
              </>
            )}
            <p style={{ marginTop: 24 }}>Also</p>
            {others.map((o) => <Link key={o.slug} href={`/${o.slug}`}>{o.title}</Link>)}
          </nav>
          <article className={p.prose} id="document">
            {blocks}
            <hr />
            <p>
              <Mail aria-hidden="true" size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />
              Questions about this document? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the <Link href="/contact">contact page</Link>.
            </p>
          </article>
        </div>
      </section>
    </SiteShell>
  );
}
