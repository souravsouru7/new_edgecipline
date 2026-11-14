import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_NAME, absoluteUrl, jsonLd } from "@/data/brand";
import { termsOfService, legalDateModified } from "@/data/legal";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/terms";
const title = `${termsOfService.title} | Edgecipline`;

export const metadata = pageMeta({ path, title, description: termsOfService.description });

const graph = pageGraph({ path, title: termsOfService.title, description: termsOfService.description, crumb: termsOfService.title });
// From the document's own "Last updated" line, never today's date.
Object.assign(graph["@graph"][0] as Record<string, unknown>, {
  dateModified: legalDateModified(termsOfService.updated),
  publisher: { "@type": "Organization", name: LEGAL_NAME, url: absoluteUrl("/") },
});

export default function TermsPage() {
  return <LegalPage doc={termsOfService} graph={jsonLd(graph)} />;
}
