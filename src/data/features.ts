/**
 * /features content — Blueprint §4 "Complete current feature inventory",
 * organised into the six product pillars, with every fact taken from PRD v3.0
 * §9. Each feature answers the Blueprint's four questions: what it does, how
 * it works, the problem it addresses and how it helps the trader.
 *
 * Claim rules (Blueprint §8): no signals or predictions, no guaranteed
 * outcomes, no invented numbers. Not listed because not shipped: discipline
 * ranking (a proposal) and direct broker sync.
 */

import type { FeatureDetail } from "@/components/site/blocks";
import { hero, pillars, tourStops, workflowScreens, type Screen } from "./home";

const tour = (id: string) => tourStops.find((t) => t.id === id)?.screen ?? null;
const SCREENS = {
  upload: workflowScreens.upload,
  journal: tour("journal"),
  dashboard: hero.screen,
  analytics: tour("analytics"),
  psychologyCost: tour("psychology"),
  hub: pillars.find((p) => p.id === "coaching")?.screen ?? null,
  coach: tour("coach"),
  dna: tour("dna"),
} satisfies Record<string, Screen | null>;

export type FeaturePillar = {
  id: string;
  letter: string;
  icon: string;
  name: string;
  promise: string;
  what: string;
  how: string;
  why: string;
  features: readonly FeatureDetail[];
};

export const featurePillars: readonly FeaturePillar[] = [
  {
    id: "capture",
    letter: "A",
    icon: "journal",
    name: "Capture every trade",
    promise: "Reduce journaling friction and create structured records.",
    what: "Turns broker screenshots — or a quick manual entry — into complete trade records with psychology attached.",
    how: "OCR and AI extract the fields, you review and correct them, then save.",
    why: "Every later insight depends on a complete, consistent record.",
    features: [
      {
        id: "screenshot-extraction",
        name: "Screenshot-to-trade extraction",
        what: "Upload a screenshot of your broker's trade history and Edgecipline extracts the trade for you.",
        how: "You preview the image and confirm it is a trade screenshot; OCR and AI then read it. Progress shows as uploading, queued, processing, completed or failed. In Indian Market mode you pick your broker first so extraction reads the right layout.",
        problem: "Typing every field after every trade is slow and repetitive — the main reason journals get abandoned.",
        benefit: "Recording a trade takes a screenshot instead of a form, so keeping a complete journal becomes realistic.",
        screen: SCREENS.upload,
      },
      {
        id: "multi-trade",
        name: "Multi-trade extraction",
        what: "One screenshot that contains several trades becomes several journal entries.",
        how: "Each trade found in the image is extracted as its own record for you to review.",
        problem: "Active traders close many positions a day; one upload per trade would recreate the friction.",
        benefit: "A day of executions can be recorded from a single history screenshot.",
      },
      {
        id: "review-before-save",
        name: "Review before save",
        what: "Every extracted field is shown to you, with a confidence score, before anything is saved.",
        how: "Correct any field you need to, then save. Images that are not trade screenshots are rejected without saving anything or using your quota, and a failed extraction never uses quota either.",
        problem: "Automatic extraction is only useful if you can trust the record it produces.",
        benefit: "You stay in control of record accuracy — the journal holds what you confirmed.",
      },
      {
        id: "manual-entry",
        name: "Manual trade entry",
        what: "Type a trade in when there is no screenshot.",
        how: "The manual form records the same trade fields, psychology fields and setup checklist as an extracted trade.",
        problem: "Not every trade has a convenient screenshot.",
        benefit: "No trade has to be left out of the journal.",
      },
      {
        id: "trade-fields",
        name: "Complete trade fields",
        what: "Instrument, buy/sell, size, entry, exit, stop loss, take profit, P&L, commission, swap, date, session, strategy, notes and risk:reward.",
        how: "Fields are filled by extraction or by hand and stay editable after saving. Indian mode adds segment, option type, strike, expiry, lot size, brokerage, STT and taxes.",
        problem: "Records that only hold P&L cannot explain where results came from.",
        benefit: "Creates records that can later be analysed by session, strategy, instrument and risk.",
      },
      {
        id: "psychology-fields",
        name: "Psychology fields",
        what: "Entry basis (plan, emotion or impulsive), mood 1–5, confidence 1–5, emotion tags, mistake tag, lesson, would-retake and self-rated quality.",
        how: "Captured on the trade itself, next to the numbers, so each outcome carries the decision and mindset behind it.",
        problem: "Most journals record what happened, not why you took the trade.",
        benefit: "Connects outcome to decision — the raw material for every psychology insight.",
      },
      {
        id: "journal",
        name: "Trade journal management",
        what: "Your trade log, newest first, with search, filters, trade detail, edit, delete and restore.",
        how: "Search by symbol; filter by direction, date, result, strategy and session. Header totals cover the whole filtered period. Deleted trades can be restored, and analytics update right away.",
        problem: "A journal that is hard to search or correct stops being trusted.",
        benefit: "Keeps your trading history organised and correct.",
        screen: SCREENS.journal,
      },
    ],
  },
  {
    id: "process",
    letter: "B",
    icon: "checklist",
    name: "Build your trading process",
    promise: "Turn a trading idea into a repeatable set of rules.",
    what: "Defines what qualifies as your setup, then measures how closely each trade followed it.",
    how: "Build setups, tick rules before entering, and every trade gets a setup score.",
    why: "Execution quality becomes something you can measure rather than remember.",
    features: [
      {
        id: "setup-builder",
        name: "Setup Builder",
        what: "Create the setups you trade, for each market, as a list of rules.",
        how: "Start from Breakout, Pullback or Reversal templates or from scratch. Up to 50 setups per market with up to 20 rules each.",
        problem: "A strategy that only lives in your head is easy to bend in the moment.",
        benefit: "Helps define, in writing, what qualifies as a trade for you.",
        pendingScreen: true,
      },
      {
        id: "setup-images",
        name: "Setup reference images",
        what: "Attach example chart images to a setup.",
        how: "Reference images sit with the setup's rules, so the picture and the checklist are in one place.",
        problem: "Rules written in words can be hard to recognise on a live chart.",
        benefit: "Makes the intended setup easier to recognise.",
      },
      {
        id: "setup-score",
        name: "Setup scoring",
        what: "The percentage of a setup's rules you followed on a trade.",
        how: "Pick a saved setup in the trade form and tick the rules you followed. Each trade keeps a copy of the rules it was scored on, so editing a setup never rewrites history.",
        problem: "“I mostly followed my plan” cannot be checked.",
        benefit: "Makes execution quality measurable, trade by trade.",
      },
      {
        id: "pre-trade-checklist",
        name: "Pre-trade checklist",
        what: "Review your rules before entering and receive a confidence grade — A+, Moderate or Low.",
        how: "Tick the rules that are met right now. On Android the checklist can live in a notification you tick from the shade.",
        problem: "Entries are often decided before the rules are checked.",
        benefit: "Encourages preparation before execution.",
      },
      {
        id: "psychology-checklist",
        name: "Psychology checklist",
        what: "A flowchart and problem grid for Impulse, Fear, Revenge, Overconfidence, Overtrading and Loss Aversion.",
        how: "Work through the emotional warning signs alongside your setup rules.",
        problem: "Emotional states rarely announce themselves while you are in them.",
        benefit: "Helps identify emotional warning signs before they become trades.",
      },
      {
        id: "checklist-history",
        name: "Checklist history and reminders",
        what: "Every completed checklist is stored; a reminder can prompt you at a chosen time.",
        how: "Set a reminder for every day or weekdays. Reminders are delivered natively on Android and iOS; on the web the setting is saved.",
        problem: "Habits that are not recorded are hard to keep.",
        benefit: "Makes your preparation habit visible over time.",
      },
    ],
  },
  {
    id: "performance",
    letter: "C",
    icon: "analytics",
    name: "Understand your performance",
    promise: "Use recorded trades to see where results come from.",
    what: "Breaks results down by instrument, strategy, session, time and risk.",
    how: "A dashboard and analytics sections are calculated from your saved trades and refresh when trades change.",
    why: "You compare choices against your own history instead of a feeling.",
    features: [
      {
        id: "dashboard",
        name: "Dashboard",
        what: "Total trades, win rate, net P&L, journal streak, equity curve, today's intelligence, an AI coach snapshot and quick actions.",
        how: "The dashboard summarises your active market. Quick actions log a trade, upload a screenshot, run a checklist or open a report.",
        problem: "Without a summary, the journal is just a list.",
        benefit: "Provides a high-level view of your trading activity in one place.",
        screen: SCREENS.dashboard,
      },
      {
        id: "performance-overview",
        name: "Performance overview",
        what: "Wins, losses, profit, average trade and weekly P&L.",
        how: "Calculated from your saved trades; refreshed when trades are added, edited or deleted.",
        problem: "Memory over-weights big wins and big losses.",
        benefit: "Shows overall performance as it actually is.",
        screen: SCREENS.analytics,
      },
      {
        id: "instrument-strategy",
        name: "Instrument and strategy analysis",
        what: "Best and worst pairs or instruments, and a strategy league.",
        how: "Results are grouped by the instrument and strategy recorded on each trade.",
        problem: "Traders often keep trading what feels familiar rather than what works for them.",
        benefit: "Helps compare historical performance across your choices.",
      },
      {
        id: "session-time",
        name: "Session and time analysis",
        what: "Performance by trading session and time of day.",
        how: "Uses the session and time on each trade.",
        problem: "Performance can differ sharply between sessions without you noticing.",
        benefit: "Helps investigate when your performance is stronger or weaker.",
      },
      {
        id: "risk-drawdown",
        name: "Risk:reward, calendar P&L and drawdown",
        what: "Risk:reward distribution, a calendar of P&L and drawdown.",
        how: "Built from the entries, exits, stops and targets you recorded.",
        problem: "Risk taken is easy to forget once a trade is closed.",
        benefit: "Makes risk and equity changes easier to understand.",
      },
      {
        id: "mistakes-patterns",
        name: "Mistake and pattern analytics",
        what: "Your most repeated mistakes and their cost, and patterns across streak, session, day, mood and setup score.",
        how: "Uses the mistake tags, psychology fields and setup scores on your trades.",
        problem: "The same mistake can repeat for months before it is recognised.",
        benefit: "Helps identify recurring areas to review.",
      },
      {
        id: "indian-costs",
        name: "Indian market cost breakdown",
        what: "Indian analytics add a P&L breakdown including brokerage, STT and taxes.",
        how: "Costs recorded on Indian trades are shown alongside results.",
        problem: "Charges can quietly change what a strategy really returns.",
        benefit: "Shows trading costs alongside results.",
      },
    ],
  },
  {
    id: "psychology",
    letter: "D",
    icon: "psychology",
    name: "Understand your psychology",
    promise: "Connect behaviour and mindset with recorded outcomes.",
    what: "Relates mood, confidence, emotions and broken rules to the results you recorded.",
    how: "Psychology fields on each trade feed analytics, a timeline, Psychology Cost and tilt detection.",
    why: "The cost of a behaviour becomes visible in your own records.",
    features: [
      {
        id: "psychology-analytics",
        name: "Psychology analytics",
        what: "How mood, confidence and emotions relate to your results.",
        how: "Compares outcomes across the psychology fields you recorded on each trade.",
        problem: "Feelings about trades are vivid; their effect on results is not.",
        benefit: "Helps investigate behavioural influences on your trading.",
      },
      {
        id: "psychology-timeline",
        name: "Psychology timeline",
        what: "A day-by-day and week-by-week view of your mindset, with a growth summary.",
        how: "Plots the psychology data from your trades and reflections over time.",
        problem: "Changes in mindset are hard to see from inside them.",
        benefit: "Makes changes in mindset easier to review.",
      },
      {
        id: "psychology-cost",
        name: "Psychology Cost",
        what: "Tracks the money associated with FOMO, revenge, fear, greed and broken rules in your recorded trades.",
        how: "Adds up the P&L lost on trades tagged with each emotion, mistake or rule violation, and shows a 0–100 cost score with your top three leaks. It unlocks at about 10 tagged trades.",
        problem: "“What do my emotions cost me?” usually has no answer.",
        benefit: "Makes the impact of behaviour visible in your own recorded data.",
        screen: SCREENS.psychologyCost,
      },
      {
        id: "revenge-tilt",
        name: "Revenge and tilt detection",
        what: "Flags revenge-trading and tilt patterns.",
        how: "Tilt is flagged after three losses in a row; revenge trading after three losses within four hours. A smart coach alert can warn you when it happens.",
        problem: "Tilt is hardest to recognise while it is happening.",
        benefit: "Makes potentially destructive patterns easier to notice.",
      },
      {
        id: "self-awareness",
        name: "Self-awareness score",
        what: "Compares how you rated your own trades with how the system rated them.",
        how: "Your Great / Average / Poor rating on each trade is compared with a system score built from setup adherence, entry basis, emotion, would-retake and confidence. It unlocks at about 15 rated trades.",
        problem: "Most traders over- or under-rate their own execution.",
        benefit: "Encourages more objective self-review.",
      },
      {
        id: "discipline-score",
        name: "Discipline score and trend",
        what: "A discipline score, its trend and your strongest habit, for both markets.",
        how: "Shown on the Discipline page for each market, alongside the trend over time.",
        problem: "Discipline is usually judged by P&L, which mixes luck with process.",
        benefit: "Helps you monitor consistency in process, not just outcome.",
      },
    ],
  },
  {
    id: "coaching",
    letter: "E",
    icon: "coach",
    name: "Get personalised coaching",
    promise: "Turn the journal into answers and improvement priorities.",
    what: "Organises your journal into answers, ranked insights, a Trading DNA report and a coach you can question.",
    how: "Insights come from your recorded data. Where there is not enough yet, a module says how much more it needs.",
    why: "The journal becomes easier to interpret — and every answer ends in an action.",
    features: [
      {
        id: "intelligence-hub",
        name: "Intelligence Hub",
        what: "Five questions, answered from your journal: What makes me money? What costs me money? What should I improve? How am I evolving? What should I do now?",
        how: "Each answer is built from your trades, analytics and psychology data. Modules without enough data show a locked state that says what is needed.",
        problem: "Analytics pages answer many questions — but not always the one you have.",
        benefit: "Makes the journal easier to interpret.",
        screen: SCREENS.hub,
      },
      {
        id: "ai-coach-feed",
        name: "AI Coach insights feed",
        what: "5–15 ranked insights about your trading.",
        how: "Rule-based generators read your recorded trades and rank insights by impact. Insights based on fewer than five trades are filtered out — a mix of problems and strengths, with no duplicate topics.",
        problem: "It is hard to know which of many numbers matters most.",
        benefit: "Surfaces notable patterns and possible next actions.",
      },
      {
        id: "trading-dna",
        name: "Trading DNA report",
        what: "An AI report of your strengths, weaknesses, best setup and session, and risk style.",
        how: "Choose a 30, 90 or 365-day window. It is generated in the background, can be regenerated once every 24 hours, and includes a quarterly comparison. You can share a Trading DNA card.",
        problem: "Your trading identity is spread across hundreds of records.",
        benefit: "Helps you understand your strengths, weaknesses and risk style in one place.",
        screen: SCREENS.dna,
      },
      {
        id: "coach-chat",
        name: "AI Coach Chat",
        what: "Ask questions about your own trading and get streaming answers.",
        how: "Answers are grounded in your last 20 trades, streaks, recent reflections, latest weekly report, analytics, psychology and DNA. Start from an insight, a trade, a reflection or a report — or ask freely. Free plan: 5 questions per week; a question is not counted if the answer fails.",
        problem: "Generic trading advice does not know your trades.",
        benefit: "Lets you ask questions about your own recorded trading. Answers never invent numbers, never give signals, and end with one concrete action.",
        screen: SCREENS.coach,
      },
    ],
  },
  {
    id: "discipline",
    letter: "F",
    icon: "reflection",
    name: "Build lasting discipline",
    promise: "Make review and consistency part of the trading routine.",
    what: "Turns improvement into small daily and weekly routines you can track.",
    how: "Missions, streaks, a morning focus, an evening check-in and a weekly report keep useful habits visible.",
    why: "Consistency in process is easier to build when it is measured.",
    features: [
      {
        id: "missions",
        name: "Missions",
        what: "Goals across risk, discipline, psychology, journaling and strategy — for example Stop Loss on Every Trade, No Revenge Trades or a 14-day journal streak.",
        how: "Up to three missions at a time. Progress updates automatically from your trades, reflections and weekly reports; recommendations target your weakest area. Some missions require Pro.",
        problem: "“Be more disciplined” is not something you can practise.",
        benefit: "Turns improvement into specific, trackable behaviours.",
      },
      {
        id: "streaks",
        name: "Journal, checklist and rule streaks",
        what: "Three streaks: logging a trade or “No Trade Today”; using the checklist on trading days; and consecutive trades at or above your setup-score threshold.",
        how: "Milestones run from 3 to 365. A streak of 7 or more that misses exactly one day can be recovered, at most once every 30 days. Reminders never shame you.",
        problem: "Win streaks reward outcomes, not process.",
        benefit: "Rewards consistent journaling, preparation and rule adherence.",
      },
      {
        id: "reflection",
        name: "Evening reflection",
        what: "A 30-second check-in: did you follow your plan, your mood and confidence, would you repeat the day, and one improvement.",
        how: "An AI line responds to your note. It can be skipped.",
        problem: "Days end without the lesson being written down.",
        benefit: "Encourages a short review of every trading day.",
      },
      {
        id: "weekly-report",
        name: "Weekly report",
        what: "A performance breakdown, a psychology read and a next-week checklist.",
        how: "Generated each week, or on demand. Any placeholder AI output is visibly labelled.",
        problem: "Weekly reviews are easy to postpone indefinitely.",
        benefit: "Creates a structured weekly review.",
      },
      {
        id: "morning-mentor",
        name: "Morning Mentor",
        what: "A 07:00 IST message that sets a focus for the day.",
        how: "Delivered as a notification and kept in your inbox.",
        problem: "Sessions often start without a behavioural priority.",
        benefit: "Helps you start the day with one thing to focus on.",
      },
      {
        id: "notifications",
        name: "Notifications and reminders",
        what: "Session, reflection, streak, weekly report, mentor and mission reminders, with an inbox and preferences.",
        how: "Turn each category on or off, with quiet hours (22:00–07:00 IST by default). Smart coach alerts flag things like a trade without a stop loss, a low setup score or a repeated mistake. Push on Android and iOS.",
        problem: "Good routines are forgotten on busy days.",
        benefit: "Keeps useful routines visible.",
      },
    ],
  },
];

/** Blueprint §4: supporting capabilities — present, but not the main story. */
export const supportingCapabilities = [
  ["Guided onboarding", "Market, trading style, a seeded first setup and a first trade — resumable, skippable and replayable."],
  ["Settings and profile", "Account, market, reminders and subscription in one place."],
  ["Help and support", "A help centre, a support assistant that finds help articles, support tickets, WhatsApp contact and feedback."],
  ["Account deletion", "Permanently delete your account and all its data from inside the app."],
] as const;

/** Flat list for structured data, llms.txt and OG cards. */
export const features = featurePillars.flatMap((pillar) =>
  pillar.features.map((f) => ({ id: f.id, title: f.name, tagline: f.benefit, pillar: pillar.name })),
);
