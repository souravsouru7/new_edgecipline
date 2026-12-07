import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = "How Edgecipline works — from a broker screenshot to coaching";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "How it works",
    title: "From one screenshot to next week’s plan",
    lede: "Snap, review, see your leaks, ask your coach, improve.",
  });
}
