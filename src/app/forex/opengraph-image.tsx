import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og-card";

export const alt = "Edgecipline for Forex — a journal built from MT4, MT5 and cTrader screenshots";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    eyebrow: "Forex",
    title: "A Forex journal that fills itself from your broker history",
    lede: "MT4, MT5, cTrader — sessions, pairs, setups, psychology and coaching from your own trades.",
  });
}
