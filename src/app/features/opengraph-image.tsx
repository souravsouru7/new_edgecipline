import { BRAND_NAME } from "@/data/brand";
import { features } from "@/data/features";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = `${BRAND_NAME} features — ${features.length} capabilities in six pillars`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Features",
    title: "Every feature of your AI discipline coach",
    lede: "AI Coach, Loss Debrief, Pre-market Plan, Mind Score, Leak Scan, Tilt Guard, Trading DNA, missions and streaks.",
  });
}
