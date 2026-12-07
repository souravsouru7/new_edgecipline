import { MarketPage } from "@/components/site/MarketPage";
import { jsonLd } from "@/data/brand";
import { indian } from "@/data/markets";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/indian-markets";
const title = "AI Discipline Coach for Indian F&O Traders — Zerodha, Upstox | Edgecipline";
const description =
  "An AI discipline coach for NSE/BSE stocks and F&O traders: CE/PE, strike, expiry and lot size, broker-aware screenshot extraction for Zerodha, Upstox, Angel One, Dhan, Groww and more, and rupee P&L with brokerage, STT and taxes.";

export const metadata = pageMeta({ path, title, description });

export default function IndianMarketsPage() {
  return <MarketPage market={indian} graph={jsonLd(pageGraph({ path, title, description, crumb: "Indian Markets" }))} />;
}
