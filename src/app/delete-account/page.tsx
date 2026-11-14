import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_NAME, absoluteUrl, jsonLd } from "@/data/brand";
import { accountDeletion, legalDateModified } from "@/data/legal";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/delete-account";
const title = `${accountDeletion.title} | Edgecipline`;

export const metadata = pageMeta({ path, title, description: accountDeletion.description });

const graph = pageGraph({ path, title: accountDeletion.title, description: accountDeletion.description, crumb: accountDeletion.title });
// From the document's own "Last updated" line, never today's date.
Object.assign(graph["@graph"][0] as Record<string, unknown>, {
  dateModified: legalDateModified(accountDeletion.updated),
  publisher: { "@type": "Organization", name: LEGAL_NAME, url: absoluteUrl("/") },
});

export default function DeleteAccountPage() {
  return <LegalPage doc={accountDeletion} graph={jsonLd(graph)} />;
}
