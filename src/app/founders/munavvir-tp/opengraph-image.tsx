import { getFounder } from "@/data/founders";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

const founder = getFounder("munavvir-tp");

export const alt = `${founder.name}, ${founder.jobTitle} at Edgecipline Private Limited`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Co-Founder of Edgecipline",
    title: founder.name,
    lede: `${founder.jobTitle}, Edgecipline Private Limited. Leads ${founder.leads}.`,
  });
}
