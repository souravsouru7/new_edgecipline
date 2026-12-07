import { MarketPage } from "@/components/site/MarketPage";
import { jsonLd } from "@/data/brand";
import { forex } from "@/data/markets";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/forex";
const title = "AI Discipline Coach for Forex Traders — MT4, MT5 & cTrader | Edgecipline";
const description =
  "An AI discipline coach for Forex traders, fed by your MT4, MT5 or cTrader history screenshots. Session, pair and strategy analytics, psychology cost, Mind Score, setups and checklists — coaching from your own trades.";

export const metadata = pageMeta({ path, title, description });

export default function ForexPage() {
  return <MarketPage market={forex} graph={jsonLd(pageGraph({ path, title, description, crumb: "Forex" }))} />;
}
