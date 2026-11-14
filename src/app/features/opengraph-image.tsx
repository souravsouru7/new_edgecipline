import { BRAND_NAME } from "@/data/brand";
import { features } from "@/data/features";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = `${BRAND_NAME} features — ${features.length} capabilities in six pillars`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Features",
    title: "Every feature, explained plainly",
    lede: "Screenshot-to-journal, setups and checklists, performance and psychology analytics, AI Coach, Trading DNA, missions and streaks.",
  });
}
