/**
 * /pricing content — PRD v3.0 §8 (plans, store products, entitlement, free
 * tier limits, lifecycle). The plan cards reuse the homepage's `freePlan`,
 * `proPlans` and `proLines` so the two pages can never disagree.
 *
 * Rules:
 *   - The 7-day trial is retired: never mention a trial.
 *   - Struck-through "was" prices only if they are a real purchasable price
 *     (monthly rate × months) — PRD §8.1. None are shown here.
 *   - Plans become available at public launch (Blueprint §8).
 */

import { freePlan, proLines, proPlans } from "./home";

export { freePlan, proLines, proPlans };

export const PRICING_FOOTNOTE =
  "Prices in INR. Plans become available at public launch. In the Android and iOS apps, Google Play and the App Store show the final price at purchase.";

/** Free vs Pro, row by row (PRD §8.5, §9.12, §9.13). */
export const compareRows: readonly (readonly [string, string, string])[] = [
  ["Trades", "2 Forex + 2 Indian, lifetime", "Unlimited, both markets"],
  ["Screenshot extraction and manual entry", "Included — share the same quota", "Included"],
  ["A failed or rejected extraction", "Never uses quota", "—"],
  ["AI Coach Chat", "5 questions per week (resets Monday)", "Unlimited, with a fair-use rate limit"],
  ["A failed coach answer", "Not counted", "Not counted"],
  ["Analytics on your own trades", "Full", "Full"],
  ["Psychology analytics and Psychology Cost", "Included", "Included"],
  ["Intelligence Hub and Trading DNA", "Included", "Included"],
  ["Weekly reports", "Included", "Included"],
  ["Setups, checklists and streaks", "Included", "Included"],
  ["Missions", "Free mission templates", "All missions, including Pro-only templates"],
  ["Forex and Indian Market modes", "Both", "Both"],
];

/** PRD §8.3: one payment system per build. */
export const billing = [
  {
    where: "Web",
    system: "Razorpay",
    detail: "Pay by UPI, card or net banking. Each purchase adds its days to your Pro period, so buying again before expiry extends it.",
  },
  {
    where: "Android",
    system: "Google Play Billing",
    detail: "Auto-renewing subscription bought and managed through Google Play, with Google Play's grace period and account hold.",
  },
  {
    where: "iPhone",
    system: "Apple In-App Purchase",
    detail: "Auto-renewing subscription managed in your Apple ID settings. Restore purchases is supported.",
  },
] as const;

export const lifecycle = [
  ["One Pro status everywhere", "Pro bought on any platform unlocks Pro on your account; your effective expiry is the latest of them."],
  ["When Pro ends", "You keep all of your data and return to the Free limits. Reminders before and after expiry make it easy to come back."],
  ["Deleting your account", "Removes your data, but does not cancel a Google Play or App Store subscription — cancel it in the store."],
] as const;

export const pricingFaqs = [
  {
    q: "Is there a free trial?",
    a: "No. Instead of a time-limited trial, the Free plan is free for life: 2 Forex and 2 Indian trades, the full analytics on them, and 5 AI Coach questions every week.",
  },
  {
    q: "What counts towards the free trade limit?",
    a: "Saved trades — whether they came from a screenshot or manual entry — including trades you later delete. Images that are not trade screenshots and failed extractions never count.",
  },
  {
    q: "When does the weekly coach quota reset?",
    a: "Every Monday at 00:00 UTC. If the coach fails to answer, the question is not counted.",
  },
  {
    q: "What happens to my data if Pro ends?",
    a: "Nothing is deleted. You keep every trade, report and insight, and return to the Free limits.",
  },
  {
    q: "Can I pay with UPI?",
    a: "On the web, checkout runs through Razorpay and supports UPI, cards and net banking. In the Android and iOS apps, payment goes through Google Play or the App Store.",
  },
  {
    q: "When can I buy Pro?",
    a: "Plans become available at the public launch. Leave your email under “Get launch updates” to hear when that happens.",
  },
] as const;
