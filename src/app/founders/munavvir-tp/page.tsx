import { FounderProfile, founderMeta } from "@/components/founders/FounderProfile";
import { getFounder } from "@/data/founders";

/** /founders/munavvir-tp — statically prerendered; content in src/data/founders.ts. */
const founder = getFounder("munavvir-tp");

export const metadata = founderMeta(founder);

export default function MunavvirTpPage() {
  return <FounderProfile founder={founder} />;
}
