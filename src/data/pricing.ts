/**
 * /pricing content — PRD v4.0 §8 (four plans, store products, entitlement,
 * limits, lifecycle). The plan cards reuse the homepage's `plans` so the two
 * pages can never disagree.
 *
 * Rules:
 *   - No trial is offered. Never say "Premium".
 *   - Struck-through "was" prices only if they are a real purchasable price
 *     (PRD §8.1). None are shown here.
 *   - Plans become available at public launch (Blueprint §8).
 *   - The limits below follow backend/config/entitlements.js as summarised in
 *     PRD §8.5. Change them there first.
 */

import { PLAN_QUALITY_NOTE, plans } from "./home";

export { PLAN_QUALITY_NOTE, plans };

export const PRICING_FOOTNOTE =
  "Prices in INR, for 30 days. Plans become available at public launch. In the Android and iOS apps, Google Play and the App Store show the final price at purchase.";

/** One row per area, columns Free / Starter / Pro / Elite (PRD §8.5). */
export const compareRows: readonly (readonly [string, string, string, string, string])[] = [
  ["Logging trades (typed, Quick log, screenshot)", "No cap", "No cap", "No cap", "No cap"],
  ["AI screenshot reads", "10 a month", "20 a day (300 a month)", "50 a day (750 a month)", "75 a day (1,100 a month)"],
  ["AI Coach questions", "5 a week", "10 a day (150 a month)", "40 a day (400 a month)", "80 a day (700 a month)"],
  ["AI Loss Debrief", "—", "—", "15 a day (200 a month)", "25 a day (350 a month)"],
  ["Analytics, Mind Score, streaks, checklist, reflections, CSV export", "Yes", "Yes", "Yes", "Yes"],
  ["AI Leak Scan", "Total + top leaks", "Total + top leaks", "+ what each leak cost", "+ what each leak cost"],
  ["Psychology Cost", "Total + top 3 leaks", "Total + top 3 leaks", "Every emotion, mistake and rule", "+ trade-by-trade drill-down"],
  ["Trading DNA", "Basic", "Basic", "Full", "+ 30 / 90 / 365-day compare"],
  ["Weekly report", "Basic", "Basic", "Full", "Deep week-on-week review"],
  ["Morning Mentor", "Basic", "Basic", "Personalised", "Advanced"],
  ["Execution report", "Overview", "Overview", "By setup and session, stop/target adherence", "+ trade by trade"],
  ["Missions", "Basic set", "Basic set", "All 21", "All 21 + your own missions"],
  ["Report Card", "—", "Yes", "Yes", "Yes"],
  ["P&L without mistakes, Tilt Guard, Pre-market Plan, rule-by-rule setup results", "—", "—", "Yes", "Yes"],
  ["Monthly review, Coach Letter, PDF export, 30-Day Programme, Mentor Share, priority support", "—", "—", "—", "Yes"],
];

/** PRD §8.3: one payment system per build. */
export const billing = [
  {
    where: "Web",
    system: "Razorpay",
    detail: "Starter, Pro or Elite for 30 days. Pay by UPI, card or net banking.",
  },
  {
    where: "Android",
    system: "Google Play Billing",
    detail: "Monthly Starter, Pro and Elite subscriptions, bought and managed through Google Play, with Google Play's grace period and account hold.",
  },
  {
    where: "iPhone",
    system: "Apple In-App Purchase",
    detail: "Monthly Starter, Pro and Elite subscriptions, managed in your Apple ID settings. Restore purchases is supported.",
  },
] as const;

export const lifecycle = [
  ["One plan everywhere", "A plan bought on any platform unlocks it on your account. If you hold more than one, the highest live plan wins."],
  ["When a plan ends", "You drop to your next live plan, or to Free. You keep all of your data, and reminders before and after expiry make it easy to come back."],
  ["Deleting your account", "Removes your data, but does not cancel a Google Play or App Store subscription — cancel it in the store."],
] as const;

export const pricingFaqs = [
  {
    q: "Is logging limited on the Free plan?",
    a: "No. Logging a trade is never paywalled — typed, Quick log or screenshot. What Free limits is AI screenshot reads (10 a month) and AI Coach questions (5 a week).",
  },
  {
    q: "What is the difference between Starter, Pro and Elite?",
    a: "Starter builds the habit: more AI reads and coach questions, plus a monthly Report Card. Pro finds and fixes leaks: P&L without mistakes, Tilt Guard, AI Loss Debrief, Pre-market Plan and all 21 missions. Elite adds coaching depth: Monthly review, Coach Letter, the 30-Day Discipline Programme, Mentor Share, PDF export and priority support.",
  },
  {
    q: "Is the AI better on higher plans?",
    a: PLAN_QUALITY_NOTE,
  },
  {
    q: "When does the weekly coach quota reset on Free?",
    a: "Every week. If the coach fails to answer, the question is not counted.",
  },
  {
    q: "What happens to my data if my plan ends?",
    a: "Nothing is deleted. You keep every trade, report and insight, and drop to your next live plan or to Free.",
  },
  {
    q: "Can I pay with UPI?",
    a: "On the web, checkout runs through Razorpay and supports UPI, cards and net banking. In the Android and iOS apps, payment goes through Google Play or the App Store.",
  },
  {
    q: "When can I buy a plan?",
    a: "Plans become available at the public launch. Leave your email under “Get launch updates” to hear when that happens.",
  },
] as const;
