import { MarketPage } from "@/components/site/MarketPage";
import { jsonLd } from "@/data/brand";
import { indian } from "@/data/markets";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/indian-markets";
const title = "Indian F&O & Stock Trading Journal — Zerodha, Upstox & more | Edgecipline";
const description =
  "A trading journal for NSE/BSE stocks and F&O: CE/PE, strike, expiry and lot size, broker-aware screenshot extraction for Zerodha, Upstox, Angel One, Dhan, Groww and more, and rupee P&L with brokerage, STT and taxes.";

export const metadata = pageMeta({ path, title, description });

export default function IndianMarketsPage() {
  return <MarketPage market={indian} graph={jsonLd(pageGraph({ path, title, description, crumb: "Indian Markets" }))} />;
}
