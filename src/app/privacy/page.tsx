import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_NAME, absoluteUrl, jsonLd } from "@/data/brand";
import { privacyPolicy, legalDateModified } from "@/data/legal";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/privacy";
const title = `${privacyPolicy.title} | Edgecipline`;

export const metadata = pageMeta({ path, title, description: privacyPolicy.description });

const graph = pageGraph({ path, title: privacyPolicy.title, description: privacyPolicy.description, crumb: privacyPolicy.title });
// From the document's own "Last updated" line, never today's date.
Object.assign(graph["@graph"][0] as Record<string, unknown>, {
  dateModified: legalDateModified(privacyPolicy.updated),
  publisher: { "@type": "Organization", name: LEGAL_NAME, url: absoluteUrl("/") },
});

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} graph={jsonLd(graph)} />;
}
