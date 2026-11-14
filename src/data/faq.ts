/**
 * /faq content, regrouped to the Blueprint §7 FAQ topics: what Edgecipline
 * is; supported markets; screenshot extraction; manual entry; AI Coach;
 * Trading DNA; signals vs coaching; privacy; the free plan; launch timing.
 *
 * Facts follow PRD v3.0. The trial is retired; plans are Free and Pro. No
 * claim of public availability before launch.
 */

import { LAUNCH_STATUS, PRODUCT_DEFINITION } from "./brand";

export type FaqCategory =
  | "About Edgecipline"
  | "Markets"
  | "Capturing trades"
  | "AI Coach and insights"
  | "Signals and advice"
  | "Pricing and launch"
  | "Privacy and data"
  | "Company";

export type FaqItem = {
  /** Stable slug — used for the accordion ids and as a deep link. */
  id: string;
  category: FaqCategory;
  q: string;
  a: string;
};

export const faqCategories: readonly FaqCategory[] = [
  "About Edgecipline",
  "Markets",
  "Capturing trades",
  "AI Coach and insights",
  "Signals and advice",
  "Pricing and launch",
  "Privacy and data",
  "Company",
] as const;

export const faqItems: readonly FaqItem[] = [
  // ── About ─────────────────────────────────────────────────────────────────
  {
    id: "what-is-edgecipline",
    category: "About Edgecipline",
    q: "What is Edgecipline?",
    a: PRODUCT_DEFINITION,
  },
  {
    id: "who-is-it-for",
    category: "About Edgecipline",
    q: "Who is Edgecipline built for?",
    a: "Retail Forex traders on MT4, MT5, cTrader or any broker that shows trade history, and Indian retail traders — especially NSE/BSE options and F&O traders on brokers like Zerodha, Upstox, Angel One, Dhan and Groww. It suits traders who have rules but break them, and who are willing to review their own behaviour. It is not built for institutional desks, fully automated trading, or anyone looking for signals.",
  },
  {
    id: "how-is-it-spelled",
    category: "About Edgecipline",
    q: "How is Edgecipline spelled? Is it a typo?",
    a: "Edgecipline is spelled E-D-G-E-C-I-P-L-I-N-E. It is an intentional brand name — a portmanteau of ‘Edge’ and ‘discipline’ — not a misspelling of discipline.",
  },
  {
    id: "how-is-it-different",
    category: "About Edgecipline",
    q: "How is it different from a spreadsheet or a P&L tracker?",
    a: "A spreadsheet records what happened. Edgecipline fills the journal from your screenshots, records why you took each trade (entry basis, mood, confidence, emotions, rules followed), and connects those to your results — then turns the patterns into coaching, missions and routines.",
  },

  // ── Markets ───────────────────────────────────────────────────────────────
  {
    id: "forex-support",
    category: "Markets",
    q: "Does Edgecipline support Forex?",
    a: "Yes. Forex mode has its own journal, setups, analytics and intelligence. Upload a trade-history screenshot from MT4, MT5, cTrader or any broker that shows your history.",
  },
  {
    id: "nifty-banknifty",
    category: "Markets",
    q: "Is it suitable for NIFTY and BANKNIFTY options traders?",
    a: "Yes. Indian Market mode records segment, instrument type, underlying, CE/PE, strike, expiry, lot size, quantity, exchange and sector, with rupee P&L that includes brokerage, STT and taxes.",
  },
  {
    id: "supported-brokers",
    category: "Markets",
    q: "Which Indian brokers are supported?",
    a: "Screenshot extraction is broker-aware for Zerodha, Upstox, Angel One, Dhan, Groww, Fyers, 5paisa, ICICI Direct, Kotak Securities and Paytm Money — you pick your broker before uploading so extraction reads the right layout.",
  },
  {
    id: "both-markets",
    category: "Markets",
    q: "I trade both Forex and Indian markets. Do they mix?",
    a: "No. Each market keeps its own journal, analytics and free-trade quota. You switch between them with one market switcher.",
  },

  // ── Capturing trades ──────────────────────────────────────────────────────
  {
    id: "how-extraction-works",
    category: "Capturing trades",
    q: "How does screenshot extraction work?",
    a: "Upload a broker screenshot and confirm it is a trade screenshot. OCR and AI extract the trade; a screenshot with several trades becomes several entries. You review every extracted field — with a confidence score — and correct anything before saving.",
  },
  {
    id: "extraction-fails",
    category: "Capturing trades",
    q: "What if extraction fails or I upload the wrong image?",
    a: "Images that are not trade screenshots are rejected without saving anything or using your quota, and a failed extraction never uses quota either. You get a plain message that says what failed, and you can retry.",
  },
  {
    id: "manual-entry",
    category: "Capturing trades",
    q: "Can I enter trades manually?",
    a: "Yes. Manual entry records the same trade fields, psychology fields and setup checklist when you don't have a screenshot.",
  },
  {
    id: "broker-sync",
    category: "Capturing trades",
    q: "Does Edgecipline connect to my broker account?",
    a: "No. Edgecipline does not sync with or log in to your broker. Trades come only from screenshots you upload or entries you type.",
  },

  // ── AI Coach and insights ─────────────────────────────────────────────────
  {
    id: "ai-coach",
    category: "AI Coach and insights",
    q: "What does the AI Coach do?",
    a: "It answers questions about your own trading, grounded in your recent trades, streaks, reflections, latest weekly report, analytics, psychology and Trading DNA. It never invents numbers, never gives signals, and ends each answer with one concrete action. The Free plan includes 5 questions per week; a question is not counted if the answer fails.",
  },
  {
    id: "what-is-trading-dna",
    category: "AI Coach and insights",
    q: "What is Trading DNA?",
    a: "An AI report of your strengths, weaknesses, best setup and session, and risk style, for a 30, 90 or 365-day window, with a quarterly comparison. It can be regenerated once every 24 hours and shared as a card.",
  },
  {
    id: "psychology-cost",
    category: "AI Coach and insights",
    q: "What is Psychology Cost?",
    a: "It totals the P&L lost on trades you tagged with an emotion, mistake or broken rule — FOMO, revenge, fear, greed and so on — and shows your top leaks. It shows outcomes for your tagged trades; it does not prove that a behaviour caused them.",
  },
  {
    id: "missions-streaks-mentor",
    category: "AI Coach and insights",
    q: "What are Missions, Streaks and the Morning Mentor?",
    a: "Missions are specific goals — like a stop loss on every trade or no revenge trades for 14 days — tracked automatically, up to three at a time. Streaks reward consistent journaling, checklist use and rule adherence. The Morning Mentor is a 07:00 IST message that sets your focus for the day.",
  },
  {
    id: "insights-locked",
    category: "AI Coach and insights",
    q: "Why are some insights locked?",
    a: "Edgecipline only shows an insight when there is enough data to support it. Until then, the module says what it needs — for example, about 10 tagged trades for Psychology Cost or about 20 trades for Trading DNA patterns.",
  },
  {
    id: "weekly-reports",
    category: "AI Coach and insights",
    q: "What is the weekly report?",
    a: "A weekly review with a performance breakdown, a psychology read and a next-week checklist, generated from your trades and reflections. Any placeholder AI output is visibly labelled.",
  },

  // ── Signals ───────────────────────────────────────────────────────────────
  {
    id: "signals",
    category: "Signals and advice",
    q: "Does Edgecipline give signals or predictions?",
    a: "No. Edgecipline never gives buy or sell signals, market predictions, price targets or financial advice, and does not offer copy trading. It coaches your behaviour using your own recorded data.",
  },
  {
    id: "guarantee",
    category: "Signals and advice",
    q: "Will Edgecipline make me profitable?",
    a: "No tool can promise that, and Edgecipline does not. It helps you investigate your own patterns — what works, what costs you — and work on specific improvements. The results depend on your trading.",
  },

  // ── Pricing and launch ────────────────────────────────────────────────────
  {
    id: "free-plan",
    category: "Pricing and launch",
    q: "Is there a free plan?",
    a: "Yes. The Free plan includes 2 Forex and 2 Indian trades, lifetime — shared between screenshot uploads and manual entries — the full analytics on them, weekly reports, Trading DNA, and 5 AI Coach questions per week. There is no time-limited trial.",
  },
  {
    id: "how-much-does-it-cost",
    category: "Pricing and launch",
    q: "How much does Pro cost?",
    a: "₹349 for 1 month, ₹899 for 3 months (about ₹300 a month) or ₹1,499 for 6 months (about ₹250 a month). Pro removes the trade limit and the weekly coach quota and unlocks Pro-only missions. Plans become available at public launch.",
  },
  {
    id: "when-will-it-launch",
    category: "Pricing and launch",
    q: "When can I use Edgecipline?",
    a: `${LAUNCH_STATUS} Leave your email under “Get launch updates” to hear when it happens.`,
  },
  {
    id: "is-the-waitlist-free",
    category: "Pricing and launch",
    q: "Is signing up for launch updates free?",
    a: "Yes. Only your email is required, there is no card, and we only email you about the launch and product and plan updates.",
  },

  // ── Privacy and data ──────────────────────────────────────────────────────
  {
    id: "how-data-is-stored",
    category: "Privacy and data",
    q: "How is my trade data stored?",
    a: "Account and trade data is stored in MongoDB Atlas and uploaded screenshots in Cloudinary, scoped to your account. Deleting your account permanently deletes its trades, screenshots, OCR data, analytics, reports and coaching history.",
  },
  {
    id: "delete-account",
    category: "Privacy and data",
    q: "Can I delete my account and data?",
    a: "Yes — from inside the app, on web, Android and iOS. See the account deletion page for exactly what is removed and what is kept for legal reasons.",
  },
  {
    id: "waitlist-data-collected",
    category: "Privacy and data",
    q: "What data is collected when I sign up for launch updates?",
    a: "Your email address, plus — only if you choose to give them — your name, phone number and trading experience, so we can send launch updates. See the Privacy Policy for details.",
  },

  // ── Company ───────────────────────────────────────────────────────────────
  {
    id: "who-are-the-founders",
    category: "Company",
    q: "Who are the founders of Edgecipline?",
    a: "Edgecipline was founded by Sourav R, who leads product, technology and strategy, and Munavvir TP, who leads operations, administration and people.",
  },
  {
    id: "which-company",
    category: "Company",
    q: "Which company builds Edgecipline?",
    a: "Edgecipline Private Limited, based in Kozhikode, Kerala, India.",
  },
] as const;

export function faqItemsIn(category: FaqCategory) {
  return faqItems.filter((item) => item.category === category);
}
