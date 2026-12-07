/**
 * /forex and /indian-markets — Blueprint §7 "Forex" and "Indian Markets".
 * Facts from PRD v4.0 §3.1 (supported platforms and brokers), §9.3 (market
 * modes and Indian fields), §9.4 (trade fields) and §9.11 (Indian
 * intelligence). Record cards list the fields the app records — no sample
 * values, so every statement on these pages is a genuine product fact.
 *
 * Guardrail (Blueprint §8): screenshot upload is not broker sync — never
 * promise a connection to a broker account.
 */

import type { RecordRow } from "@/components/site/blocks";

export type MarketData = {
  slug: "forex" | "indian-markets";
  name: string;
  hero: { label: string; title: readonly [string, string]; lede: string; chips: readonly string[] };
  record: { head: string; sub: string; rows: readonly RecordRow[]; note: string };
  sources: { title: readonly [string, string]; lead: string; items: readonly string[]; note: string };
  fields: { title: readonly [string, string]; lead: string; rows: readonly (readonly [string, string])[] };
  analysis: { title: readonly [string, string]; lead: string; items: readonly (readonly [string, string])[] };
  process: { title: readonly [string, string]; lead: string; items: readonly (readonly [string, string])[] };
  other: { name: string; href: string; note: string };
};

export const forex: MarketData = {
  slug: "forex",
  name: "Forex",
  hero: {
    label: "Forex",
    title: ["An AI discipline coach", "for Forex traders."],
    lede: "Screenshot your MT4, MT5 or cTrader history — or any broker that shows trade history — and Edgecipline extracts the trade. Then it connects every trade to your session, setup, risk and mindset, so you can see what actually drives your results.",
    chips: ["MT4", "MT5", "cTrader", "Any broker history screenshot"],
  },
  record: {
    head: "A Forex trade record",
    sub: "What Edgecipline records",
    rows: [
      ["Instrument · direction", "Pair, buy or sell"],
      ["Size", "As shown by your platform"],
      ["Entry · exit", "Read from your screenshot"],
      ["Stop loss · take profit", "Planned risk and target"],
      ["Commission · swap", "Costs of the trade"],
      ["Session", "When you traded"],
      ["Setup score", "% of your setup rules followed"],
      ["Entry basis", "Plan, emotion or impulsive"],
      ["Mood · confidence", "Each rated 1–5"],
    ],
    note: "Fields recorded on every Forex trade",
  },
  sources: {
    title: ["Built for the platforms", "Forex traders use."],
    lead: "Upload a screenshot of your trade history. OCR and AI read it; one screenshot with several trades becomes several entries, and you review every field before saving.",
    items: ["MetaTrader 4", "MetaTrader 5", "cTrader", "Any broker that shows trade history"],
    note: "Edgecipline reads screenshots you upload. It does not connect to or sync with your broker account.",
  },
  fields: {
    title: ["Every field a Forex trade", "needs for review."],
    lead: "Extracted from your screenshot or entered by hand — and editable after saving.",
    rows: [
      ["Instrument and direction", "The pair, buy or sell."],
      ["Size", "Position size as recorded by your platform."],
      ["Entry, exit, stop loss, take profit", "Prices that make risk and execution reviewable."],
      ["P&L, commission and swap", "The result and the costs that shaped it."],
      ["Date and session", "When you traded — the basis for session and time analysis."],
      ["Strategy and setup", "Which setup the trade was meant to be, and the rules you ticked."],
      ["Risk:reward and notes", "Planned risk against reward, plus your own notes."],
      ["Psychology", "Entry basis, mood, confidence, emotion tags, mistake, lesson and would-retake."],
    ],
  },
  analysis: {
    title: ["See which sessions, pairs and setups", "work for you."],
    lead: "Forex analytics are calculated only from your Forex trades.",
    items: [
      ["Session and time", "Performance by trading session and time of day — London, New York or Asia, as you recorded it."],
      ["Best and worst pairs", "Which instruments you trade well, and which cost you."],
      ["Strategy league", "Your setups compared on your own results."],
      ["Risk:reward and drawdown", "Risk distribution, calendar P&L and drawdown."],
      ["Psychology Cost", "The P&L lost on trades tagged FOMO, revenge, fear, greed or broken rules."],
      ["Patterns", "Streak, session, day, mood and setup-score patterns once there is enough data."],
    ],
  },
  process: {
    title: ["Rules, psychology and coaching —", "for your Forex trading."],
    lead: "The full discipline layer works in Forex mode.",
    items: [
      ["Setups and checklists", "Breakout, Pullback and Reversal templates; a pre-trade checklist with an A+, Moderate or Low grade."],
      ["Psychology analytics", "How mood, confidence and emotions relate to your Forex results; revenge and tilt flags."],
      ["Intelligence Hub", "What makes me money, what costs me money, what to improve, how I am evolving, what to do now."],
      ["AI Coach and Trading DNA", "Questions answered from your own trades; a 30, 90 or 365-day DNA report."],
      ["Missions and streaks", "Specific behaviours to practise, and streaks that reward process."],
      ["Reflection and weekly report", "A 30-second evening check-in and a weekly review with a next-week checklist."],
    ],
  },
  other: { name: "Indian Markets", href: "/indian-markets", note: "Trade NSE / BSE too? Indian stocks and F&O have their own mode." },
};

export const indian: MarketData = {
  slug: "indian-markets",
  name: "Indian Markets",
  hero: {
    label: "Indian Markets",
    title: ["An AI discipline coach", "for Indian stocks and F&O."],
    lede: "A dedicated Indian Market mode for NSE and BSE stocks and options — with CE/PE, strike, expiry and lot size, broker-aware screenshot extraction for ten Indian brokers, and rupee P&L that shows brokerage, STT and taxes.",
    chips: ["NSE", "BSE", "F&O", "CE / PE", "₹ P&L with charges"],
  },
  record: {
    head: "An Indian trade record",
    sub: "What Edgecipline records",
    rows: [
      ["Segment", "Cash or F&O"],
      ["Exchange", "NSE or BSE"],
      ["Underlying", "NIFTY, BANKNIFTY or the stock"],
      ["Option type", "CE or PE"],
      ["Strike · expiry", "The contract you traded"],
      ["Lot size · quantity", "Position size"],
      ["Charges", "Brokerage, STT and taxes"],
      ["P&L", "In rupees, with charges shown"],
      ["Entry basis · mood", "Plan, emotion or impulsive · 1–5"],
    ],
    note: "Fields recorded on every Indian trade",
  },
  sources: {
    title: ["Broker-aware extraction", "for Indian brokers."],
    lead: "In Indian Market mode, you choose your broker before uploading, so extraction reads that broker's screenshot layout. Tickers come from NSE's stock list — never the AI's memory — and the stock name is shown as printed. One screenshot with several trades becomes several entries.",
    items: ["Zerodha", "Upstox", "Angel One", "Dhan", "Groww", "Fyers", "5paisa", "ICICI Direct", "Kotak Securities", "Paytm Money"],
    note: "Edgecipline reads screenshots you upload. It does not connect to or sync with your broker or demat account.",
  },
  fields: {
    title: ["Option fields, not", "a Forex form with rupees."],
    lead: "Every Indian trade records the fields an F&O or cash trade actually has.",
    rows: [
      ["Segment and instrument type", "Cash or F&O; stock, future or option."],
      ["Underlying", "NIFTY, BANKNIFTY or the stock."],
      ["Option type", "CE or PE."],
      ["Strike and expiry", "The contract you traded."],
      ["Lot size and quantity", "Position size in lots and units."],
      ["Exchange and sector", "NSE or BSE, and the sector for stock trades."],
      ["Brokerage, STT and taxes", "Charges recorded with the trade, so net P&L is honest."],
      ["Psychology", "Entry basis, mood, confidence, emotion tags, mistake, lesson and would-retake."],
    ],
  },
  analysis: {
    title: ["Rupee analytics,", "with the charges included."],
    lead: "Indian analytics are calculated only from your Indian trades, with currency, symbols and labels in Indian terms.",
    items: [
      ["P&L breakdown", "Gross P&L against brokerage, STT and taxes."],
      ["Instrument and strategy", "Which underlyings, option types and setups work for you."],
      ["Session and time", "When in the trading day your results are stronger or weaker."],
      ["Psychology Cost", "The rupees lost on trades tagged FOMO, revenge, fear, greed or broken rules."],
      ["Risk patterns", "How your risk behaviour changes across trades."],
      ["Indian dashboard", "Total trades, win rate, net P&L and your journal streak for Indian trades."],
    ],
  },
  process: {
    title: ["Six intelligence modules", "for Indian traders."],
    lead: "Indian Market mode has its own intelligence: Trading DNA, Patterns, Risk Patterns, Psychology Cost, Self-Awareness and AI Coach.",
    items: [
      ["Trading DNA", "Strengths, weaknesses, best setup and session, and risk style."],
      ["Patterns", "Streak, session, day, mood and setup-score patterns."],
      ["Risk Patterns", "How risk-taking shows up in your Indian trades."],
      ["Psychology Cost", "What emotions and broken rules cost, in rupees."],
      ["Self-Awareness", "Your own trade ratings compared with the system's."],
      ["AI Coach", "Ranked insights and chat, grounded in your Indian trades."],
    ],
  },
  other: { name: "Forex", href: "/forex", note: "Trade Forex too? Forex has its own journal, analytics and coaching." },
};

/** PRD §9.3: what keeping markets separate means. */
export const separation = [
  ["Separate journals", "Forex and Indian trades never mix."],
  ["Separate analytics", "Each market's analytics and intelligence use only its own trades."],
  ["Separate coaching", "Missions, Pre-market Plan and Today's plan run per market — Indian wording uses the 09:15 open and 15:30 close."],
  ["One switch", "Change market from the header or drawer at any time."],
] as const;
