/**
 * /about content — every line from PRD v4.0 (product-requirements-document.pdf): §1 Identity,
 * §2 Problem, §3 Target users, §6.3 Product principles, §1.4 Voice rules.
 * Company facts come from src/data/brand.ts.
 */

import {
  BRAND_ETYMOLOGY, CONTACT_EMAIL, CONTENT_UPDATED, FOUNDING_YEAR, HEADQUARTERS_DISPLAY, LAUNCH_STATUS, LEGAL_NAME, PRODUCT_DEFINITION, SITE_URL,
} from "./brand";

export const INTRO =
  "Retail traders know they should journal, but most do not do it consistently. Edgecipline removes the journaling friction and turns the journal into coaching.";

/** PRD §2, plain. */
export const PROBLEM = [
  "Manual journaling is slow, repetitive and emotionally uncomfortable after losses.",
  "When traders do journal, the records are incomplete and do not connect execution, psychology, setup rules and P&L.",
] as const;

/** PRD §1.2–1.3. */
export const MISSION =
  "Help retail traders become consistent by making journaling effortless and turning the journal into honest, specific coaching about behaviour — not predictions about the market.";
export const VISION = "A discipline operating system for retail traders.";

/** PRD §3: who it is for — and who it is not for. */
export const audience = {
  primary: [
    ["Retail Forex traders", "On MT4, MT5, cTrader or any broker that shows trade history screenshots."],
    ["Indian retail traders", "Especially NSE/BSE options and F&O traders on Zerodha, Upstox, Angel One, Dhan, Groww, Fyers, 5paisa, ICICI Direct, Kotak Securities or Paytm Money."],
  ],
  secondary: [
    ["Early-stage traders", "Not yet profitable, but willing to review their behaviour."],
    ["Communities and mentors", "Small trading communities, mentors and educators who want students to journal."],
  ],
  notFor: [
    "Institutional desks",
    "High-frequency or fully automated traders",
    "Anyone who will only accept direct broker sync",
    "Anyone looking for signals, copy trading or financial advice",
  ],
} as const;

/** PRD §6.3 product principles, in plain words. */
export const principles = [
  ["Reduce journaling friction first", "If recording a trade is hard, nothing else works. Screenshots come before everything."],
  ["Show insights only when the data can support them", "Otherwise, a locked state says exactly what is still needed."],
  ["Keep Forex and Indian data fully separate", "Each market has its own journal, analytics and coaching."],
  ["Coach discipline; never predict the market", "No signals, predictions, price targets or financial advice."],
  ["Every insight ends in an action", "One concrete thing to do next — not a wall of charts."],
  ["Failures are honest and recoverable", "Say what failed, never charge for our failure, always offer a retry."],
] as const;

/** PRD §1.4 voice rules, as commitments — plus the site's own content policy. */
export const voice = [
  "We speak from your data — “this is what your data shows”, never “the market will”.",
  "We never invent numbers. If there is not enough data, we say so.",
  "No shaming. Broken streaks and losses are information, not failure.",
  "Plain, short English — with the terms Indian traders actually use: F&O, CE/PE, lot, expiry, NIFTY, BANKNIFTY.",
  "On this website: only real app screens and documented product facts. No customer counts, ratings, reviews, testimonials or sample statistics.",
] as const;

/** The company's two founders and what each leads. */
export const founders = [
  { name: "Sourav R", role: "Co-Founder — Product, Technology and Strategy" },
  { name: "Munavvir TP", role: "Co-Founder — Operations, Administration and People" },
] as const;

export const launchStatus = {
  eyebrow: "Public launch coming soon",
  state: "Android in testing — iOS in development",
  body: `${LAUNCH_STATUS} Leave your email under “Get launch updates” to hear when the official launch happens.`,
} as const;

/**
 * "Edgecipline at a glance": one quotable fact sheet for people, search
 * engines and AI assistants. Every line restates a fact documented elsewhere
 * on the site (PRD v4.0); nothing here is new or estimated.
 */
export const factSheet: readonly (readonly [string, string])[] = [
  ["What it is", PRODUCT_DEFINITION],
  ["Category", "AI discipline coach for retail traders (trading psychology and discipline software)."],
  ["Built for", "Retail Forex traders on MT4, MT5 and cTrader, and Indian stock and F&O traders on NSE and BSE (NIFTY, BANKNIFTY options)."],
  ["Indian brokers supported", "Zerodha, Upstox, Angel One, Dhan, Groww, Fyers, 5paisa, ICICI Direct, Kotak Securities and Paytm Money (screenshot extraction)."],
  ["Key features", "AI Coach, AI Loss Debrief, AI Pre-market Plan, Mind Score, AI Leak Scan, Psychology Cost, Tilt Guard, P&L without mistakes, Trading DNA, missions, streaks and weekly reports."],
  ["How trades get in", "A broker screenshot read by OCR and AI, a five-tap Quick log, or manual entry. No broker login or sync."],
  ["Plans", "Free (₹0, for life), Starter ₹349, Pro ₹699 and Elite ₹999, each per 30 days. Same AI quality on every plan."],
  ["What it never does", "No buy or sell signals, market predictions, price targets, copy trading or financial advice."],
  ["Platforms", "Web, Android and iOS."],
  ["Launch status", LAUNCH_STATUS],
  ["Company", `${LEGAL_NAME}, ${HEADQUARTERS_DISPLAY}. Founded ${FOUNDING_YEAR}.`],
  ["Founders", "Sourav R (Co-Founder, Product, Technology and Strategy) and Munavvir TP (Co-Founder, Operations, Administration and People)."],
  ["The name", BRAND_ETYMOLOGY],
  ["Website and contact", `${SITE_URL.replace(/^https?:\/\//, "")} · ${CONTACT_EMAIL}`],
  ["Facts last updated", CONTENT_UPDATED],
];
