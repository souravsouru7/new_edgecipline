import { FOUNDER_NAMES } from "@/data/founders";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = `The founders of Edgecipline: ${FOUNDER_NAMES}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Founders",
    title: `The founders of Edgecipline`,
    lede: `${FOUNDER_NAMES}, co-founders of Edgecipline Private Limited.`,
  });
}
