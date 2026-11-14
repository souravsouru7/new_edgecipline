import { MarketPage } from "@/components/site/MarketPage";
import { jsonLd } from "@/data/brand";
import { forex } from "@/data/markets";
import { pageGraph, pageMeta } from "@/lib/page-meta";

const path = "/forex";
const title = "Forex Trading Journal — MT4, MT5 & cTrader Screenshots | Edgecipline";
const description =
  "A Forex trading journal built from your MT4, MT5 or cTrader history screenshots. Session, pair and strategy analytics, psychology cost, setups and checklists, and an AI discipline coach — from your own trades.";

export const metadata = pageMeta({ path, title, description });

export default function ForexPage() {
  return <MarketPage market={forex} graph={jsonLd(pageGraph({ path, title, description, crumb: "Forex" }))} />;
}
