/**
 * /faq content, regrouped to the Blueprint §7 FAQ topics: what Edgecipline
 * is; supported markets; screenshot extraction; manual entry; AI Coach;
 * Trading DNA; signals vs coaching; privacy; the free plan; launch timing.
 *
 * Facts follow PRD v4.0. Plans are Free, Starter, Pro and Elite. No trial.
 * No claim of public availability before launch. Positioning: AI discipline
 * coach first; the journal is how the coach is fed.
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
    a: "A spreadsheet records what happened. Edgecipline is a coach: it logs trades from your screenshots, records why you took each trade (entry basis, mood, confidence, emotions, rules followed), and connects those to your results — then turns the patterns into coaching, missions and routines.",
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
    a: "No. Each market keeps its own journal and analytics. You switch between them with one market switcher.",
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
    a: "Images that are not trade screenshots are rejected without saving anything or using an AI read, and a failed extraction never uses one either. You get a plain message that says what failed, and you can retry.",
  },
  {
    id: "manual-entry",
    category: "Capturing trades",
    q: "Can I enter trades manually?",
    a: "Yes. Quick log records a trade in five taps — instrument, long or short, result, one emotion and “followed my plan?” — and the full form records every trade and psychology field. Logging is never paywalled on any plan.",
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
    a: "It answers questions about your own trading, grounded in your recent trades, streaks, reflections, latest weekly report, analytics, psychology and Trading DNA. It never invents numbers, never gives signals, and ends each answer with one concrete action. Free includes 5 questions a week; Starter 10, Pro 40 and Elite 80 a day. A question is not counted if the answer fails.",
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
    a: "Missions are specific goals — like a stop loss on every trade or no revenge trades for 14 days — tracked automatically, up to three at a time. Free and Starter get a basic set of 8, Pro all 21, and Elite can also write their own. Streaks reward consistent journaling, checklist use and rule adherence — a reflection or a planned day off keeps the streak. The Morning Mentor is a 07:00 IST message that sets your focus for the day.",
  },
  {
    id: "mind-score",
    category: "AI Coach and insights",
    q: "What is the Mind Score?",
    a: "A 0–100 score of your trading psychology — emotional control, discipline, recovery, self-awareness and journaling. It never uses P&L. It unlocks after 3 journaled days, has six levels from Rookie Mind to Mind Master, and is on every plan.",
  },
  {
    id: "leak-scan",
    category: "AI Coach and insights",
    q: "What is the AI Leak Scan?",
    a: "Upload last month's P&L screenshots (up to 10) and Edgecipline shows what emotions cost you in money. It is free, needs 5 trades, and runs once every 30 days. Everyone sees the total; Pro and Elite also see what each leak cost.",
  },
  {
    id: "loss-debrief-premarket",
    category: "AI Coach and insights",
    q: "What are the AI Loss Debrief, Pre-market Plan and Tilt Guard?",
    a: "Pro features built from your own trades. Loss Debrief adds two lines to every losing trade: why, and what next. Pre-market Plan gives you what to avoid today and three rules each morning. Tilt Guard shows, after two losses in a row, what your next trade usually did the last five times.",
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
    a: "Yes, free for life. Log as many trades as you like (logging is never paywalled), with 10 AI screenshot reads a month, 5 AI Coach questions a week, a free AI Leak Scan, analytics, Mind Score, streaks and reflections. There is no time-limited trial.",
  },
  {
    id: "how-much-does-it-cost",
    category: "Pricing and launch",
    q: "How much do the paid plans cost?",
    a: "Starter is ₹349, Pro ₹699 and Elite ₹999, each for 30 days. Starter builds the habit (more AI reads and coach questions, a monthly Report Card); Pro finds and fixes leaks (P&L without mistakes, Tilt Guard, Loss Debrief, Pre-market Plan, all 21 missions); Elite adds a Monthly review, Coach Letter, 30-Day Discipline Programme, Mentor Share, PDF export and priority support. Every plan uses the same AI models and quality. Plans become available at public launch.",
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
    a: "Edgecipline was founded by Sourav R and Munavvir TP, the two co-founders of Edgecipline Private Limited. Sourav R is Co-Founder – Product & Technology and leads product, technology and strategy. Munavvir TP is Co-Founder – Operations & People and leads operations, administration and people. Both founders have profiles at edgecipline.com/founders.",
  },
  {
    id: "who-is-sourav-r",
    category: "Company",
    q: "Who is Sourav R of Edgecipline?",
    a: "Sourav R is a co-founder of Edgecipline Private Limited and its Co-Founder – Product & Technology. He leads product, technology and strategy: the product roadmap, the software architecture behind AI screenshot extraction and the Trading DNA engine, business planning and product execution.",
  },
  {
    id: "who-is-munavvir-tp",
    category: "Company",
    q: "Who is Munavvir TP of Edgecipline?",
    a: "Munavvir TP is a co-founder of Edgecipline Private Limited and its Co-Founder – Operations & People. He leads operations, administration and people — business operations, internal processes, documentation and reporting, people coordination and client communication — and brings more than seven years of operations, administration and HR experience across India and the UAE.",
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
