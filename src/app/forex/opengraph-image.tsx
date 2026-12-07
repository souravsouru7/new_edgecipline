import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = "Edgecipline for Forex — a journal built from MT4, MT5 and cTrader screenshots";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Forex",
    title: "An AI discipline coach for Forex traders",
    lede: "Snap your MT4, MT5 or cTrader history — your coach shows what makes and costs you money.",
  });
}
