import { FounderProfile, founderMeta } from "@/components/founders/FounderProfile";
import { getFounder } from "@/data/founders";

/** /founders/sourav-r — statically prerendered; content in src/data/founders.ts. */
const founder = getFounder("sourav-r");

export const metadata = founderMeta(founder);

export default function SouravRPage() {
  return <FounderProfile founder={founder} />;
}
