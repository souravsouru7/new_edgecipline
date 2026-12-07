import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = "About Edgecipline — why we built an AI discipline coach";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "About Edgecipline",
    title: "Built for the trader behind the trades",
    lede: "Edgecipline Private Limited, Kozhikode, Kerala. Founded by Sourav R and Munavvir TP.",
  });
}
