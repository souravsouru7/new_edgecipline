import { BRAND_NAME } from "@/data/brand";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = `${BRAND_NAME} pricing — Free for life, Pro from ₹349`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Pricing",
    title: "Start free. Upgrade when your coach earns it.",
    lede: "Free for life · Starter ₹349 · Pro ₹699 · Elite ₹999 — per 30 days",
  });
}
