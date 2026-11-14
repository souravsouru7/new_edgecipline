import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = "Edgecipline for Indian Markets — stocks and F&O journaling with CE/PE, strike, expiry and charges";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Indian Markets",
    title: "Indian stocks and F&O, journaled the way you trade them",
    lede: "CE/PE, strike, expiry, lot size — and rupee P&L with brokerage, STT and taxes.",
  });
}
