/**
 * Homepage content — "The Trading Evidence Journal".
 *
 * Every product statement here is taken from PRD v3.0
 * (product-requirements-document.md) and the Pre-Launch Website Blueprint
 * v1.0. Rules that apply to anything added to this file:
 *
 *   - No invented numbers, customer counts, testimonials or outcomes.
 *   - No signals, predictions, price targets or financial advice.
 *   - Public launch is upcoming: never "available now" or "download".
 *   - Not shipped, so never listed: discipline ranking (a proposal) and direct
 *     broker sync (screenshot upload is not broker sync).
 *
 * Real application screenshots go in /public/home/screens/. Set `screen` on
 * the matching entry below and the placeholder slot is replaced
 * automatically; until then the page shows a clearly labelled empty frame.
 */

import { PRODUCT_DEFINITION } from "./brand";

export type Screen ={ src: string; alt: string; width: number; height: number };

/* ── 01 Hero ─────────────────────────────────────────────────────────────── */

export const hero = {
  kicker: "Public launch coming soon",
  title: ["Every trade tells a story.", "Most traders never read it."],
  /** PRD §1.1, verbatim. */
  definition: PRODUCT_DEFINITION,
  /** PRD §1.3 wedge. */
  wedge: "The trading journal that fills itself from your broker screenshots.",
  markets: ["Forex", "Indian stocks & F&O"],
  /** Real mobile screenshot; when set, a phone appears beside the 3D laptop. */
  mobileScreen: null as Screen | null,
  /** Real desktop dashboard screenshot. */
  screen: { src: "/home/screens/dashboard.webp", alt: "Edgecipline web dashboard: a discipline streak, the Trading Growth Path from Build Setup to Coach & Report, and KPI cards for total trades, win rate, net P&L and discipline streak.", width: 1900, height: 688 } as Screen | null,
};

/* ── 02 Reality ──────────────────────────────────────────────────────────── */

export const reality = [
  {
    title: "The same mistakes, again",
    body: "A rule gets broken, the lesson feels obvious — and a few weeks later the same trade happens again. Without a record, a pattern never looks like a pattern.",
  },
  {
    title: "Decisions made in the moment",
    body: "Entries after a loss, sizing up after a win, closing early from fear. Emotional decisions rarely feel emotional while you are making them.",
  },
  {
    title: "A journal that stops",
    body: "Manual journaling is slow and repetitive, and uncomfortable after a losing day. So entries get skipped, and the records that remain are incomplete.",
  },
  {
    title: "Lessons that fade",
    body: "Big wins and big losses are remembered. The ordinary trades — where most habits actually live — are forgotten.",
  },
] as const;

/* ── 03 Missing piece ────────────────────────────────────────────────────── */

/** PRD §2 — the questions traders cannot answer without connected records. */
export const missingQuestions = [
  "Which market, session, setup or instrument actually makes me money?",
  "Am I following my plan or trading emotionally?",
  "How much do FOMO, revenge trading, overconfidence and broken rules cost me?",
  "Which mistakes repeat most often?",
  "What should I change next week?",
] as const;

/* ── 04 Introducing ──────────────────────────────────────────────────────── */

export const isList = [
  "A journal built from your broker screenshots",
  "Insights calculated from your own recorded trades",
  "Coaching that ends in one concrete action",
  "Locked states that say when there is not enough data yet",
] as const;

export const isNotList = [
  "Buy or sell signals",
  "Market predictions or price targets",
  "Copy trading",
  "Financial advice",
] as const;

export const introFlow = [
  ["Screenshot", "Upload a broker screenshot, or enter the trade manually."],
  ["Structured journal", "Trade fields, psychology fields and setup rules in one record."],
  ["Your own data", "Analytics, psychology and patterns from the trades you recorded."],
  ["Next action", "Every insight ends in one specific thing to do next."],
] as const;

/* ── 05 Screenshot-to-journal ────────────────────────────────────────────── */

export const workflowSteps = [
  {
    title: "Upload a broker screenshot",
    text: "Choose a screenshot of your trade history and preview it to confirm it is a trade screenshot. In Indian Market mode, pick your broker so extraction reads the right layout.",
  },
  {
    title: "OCR and AI extraction",
    text: "OCR and AI read the image and extract the trade. One screenshot that contains several trades becomes several entries. Progress is shown as uploading, queued, processing, then completed or failed.",
  },
  {
    title: "Review before you save",
    text: "Every extracted field is shown with a confidence score. Correct anything that is wrong — you stay in control of the record.",
  },
  {
    title: "Save a structured trade",
    text: "Add psychology details and tick the setup rules you followed. The trade joins your journal and your analytics update.",
  },
] as const;

export const workflowNotes = [
  "Images that are not trade screenshots are rejected without saving anything or using your free-trade quota. A failed extraction never uses quota either.",
  "No screenshot? Manual entry records the same trade fields.",
  "Forex and Indian market journals are kept fully separate.",
] as const;

/** Placeholders for the upload and review screens. */
export const workflowScreens = {
  upload: { src: "/home/screens/upload.webp", alt: "Edgecipline Upload Forex Trade screen: a three-step Upload, Extract, Save indicator and a drop zone for PNG, JPG, JPEG or WEBP trade screenshots.", width: 1900, height: 700 } as Screen | null,
  review: null as Screen | null,
};

/* ── 06 Six pillars ──────────────────────────────────────────────────────── */

export type Pillar = {
  id: string;
  letter: string;
  icon: string;
  name: string;
  promise: string;
  what: string;
  how: string;
  why: string;
  features: readonly (readonly [string, string])[];
  screen?: Screen;
};

/** Feature lists follow the Blueprint §4 inventory (PRD v3.0 §9). */
export const pillars: readonly Pillar[] = [
  {
    id: "capture",
    letter: "A",
    icon: "journal",
    name: "Capture every trade",
    promise: "Reduce journaling friction and create structured records.",
    what: "Turns broker screenshots — or a quick manual entry — into complete trade records with psychology attached.",
    how: "OCR and AI extract the fields, you review and correct them, then save. Search, filter, edit, delete and restore keep the journal accurate.",
    why: "A complete, consistent record is what every later insight depends on.",
    features: [
      ["Screenshot-to-trade extraction", "Upload a broker screenshot; OCR and AI extract the trade."],
      ["Multi-trade extraction", "One screenshot with several trades becomes several entries."],
      ["Review before save", "Check extracted fields and confidence, then correct details."],
      ["Manual trade entry", "Record a trade without a screenshot."],
      ["Complete trade fields", "Instrument, direction, size, entry, exit, SL, TP, P&L, costs, date, session, strategy, notes, risk:reward."],
      ["Psychology fields", "Entry basis, mood, confidence, emotion tags, mistake, lesson, would-retake, self-rated quality."],
      ["Journal management", "Search, filter, view, edit, delete and restore records."],
    ],
  },
  {
    id: "process",
    letter: "B",
    icon: "checklist",
    name: "Build your trading process",
    promise: "Turn a trading idea into a repeatable set of rules.",
    what: "Defines what qualifies as your setup, then measures how closely each trade followed it.",
    how: "Build setups from Breakout, Pullback or Reversal starter templates, attach chart examples, and tick rules before entering. Each trade gets a setup score.",
    why: "Execution quality becomes something you can measure rather than remember.",
    features: [
      ["Setup Builder", "Setups for each market, with Breakout, Pullback and Reversal starter templates."],
      ["Setup reference images", "Attach example charts so the setup is easier to recognise."],
      ["Setup scoring", "The percentage of a setup's rules followed on a trade."],
      ["Pre-trade checklist", "Review rules before entering and receive a confidence grade (A+, Moderate, Low)."],
      ["Psychology checklist", "Impulse, Fear, Revenge, Overconfidence, Overtrading and Loss Aversion."],
      ["Checklist history and reminders", "Completed checklists are stored; reminders at a chosen time."],
    ],
  },
  {
    id: "performance",
    letter: "C",
    icon: "analytics",
    name: "Understand your performance",
    promise: "Use recorded trades to see where results come from.",
    what: "Breaks your results down by instrument, strategy, session, time and risk.",
    how: "A dashboard and analytics sections are calculated from your saved trades and refresh when trades change.",
    why: "You can compare choices against your own history instead of a feeling.",
    features: [
      ["Dashboard", "Total trades, win rate, net P&L, journal streak, equity curve and quick actions."],
      ["Performance overview", "Wins, losses, profit, average trade and weekly P&L."],
      ["Instrument and strategy analysis", "Best and worst pairs or instruments, and a strategy comparison."],
      ["Session and time analysis", "Performance by trading session and time of day."],
      ["Risk:reward, calendar P&L and drawdown", "Risk distribution and equity changes over time."],
      ["Mistake and pattern analytics", "Repeated mistakes and patterns across streak, session, day, mood and setup score."],
      ["Indian market cost breakdown", "Brokerage, STT and tax shown alongside results."],
    ],
  },
  {
    id: "psychology",
    letter: "D",
    icon: "psychology",
    name: "Understand your psychology",
    promise: "Connect behaviour and mindset with recorded outcomes.",
    what: "Relates mood, confidence, emotions and broken rules to the results you recorded.",
    how: "Psychology fields saved on each trade feed psychology analytics, a timeline, Psychology Cost and revenge and tilt detection.",
    why: "The cost of a behaviour becomes visible in your own records.",
    features: [
      ["Psychology analytics", "How mood, confidence and emotions relate to results."],
      ["Psychology timeline", "Day-by-day and week-by-week mindset view."],
      ["Psychology Cost", "Costs associated with FOMO, revenge, fear, greed and broken rules."],
      ["Revenge and tilt detection", "Flags revenge-trading and tilt patterns."],
      ["Self-awareness score", "Compares self-rated with system-rated trade quality."],
      ["Discipline score and trend", "Discipline trend and strongest habit."],
    ],
  },
  {
    id: "coaching",
    letter: "E",
    icon: "coach",
    name: "Get personalised coaching",
    promise: "Turn the journal into answers and improvement priorities.",
    what: "Organises your journal into answers, ranked insights, a Trading DNA report and a coach you can question.",
    how: "Insights come from your recorded trades, reviews and reflections. Where there is not enough data yet, a module says how much more it needs instead of guessing.",
    why: "The journal becomes easier to interpret — and every answer ends in an action.",
    screen: { src: "/home/screens/intelligence-hub.webp", alt: "Edgecipline Intelligence Hub: a Data, Analytics, Insight, Action, Improvement loop, then What Makes Me Money and What Costs Me Money sections with Trading DNA, best pattern, psychology cost and risk pattern cards.", width: 1900, height: 789 },
    features: [
      ["Intelligence Hub", "What makes me money? What costs me money? What should I improve? How am I evolving? What should I do now?"],
      ["AI Coach insights feed", "Ranked insights from rule-based insight generators."],
      ["Trading DNA report", "AI report for 30, 90 or 365 days, with a quarterly comparison."],
      ["Share Trading DNA", "A shareable Trading DNA card."],
      ["AI Coach Chat", "Ask questions grounded in your recent trades, streaks, reflections, reports, analytics, psychology and DNA."],
    ],
  },
  {
    id: "discipline",
    letter: "F",
    icon: "reflection",
    name: "Build lasting discipline",
    promise: "Make review and consistency part of the trading routine.",
    what: "Turns improvement into small daily and weekly routines you can track.",
    how: "Streaks, a morning focus, an evening check-in and a weekly report keep useful habits visible.",
    why: "Consistency in process is easier to build when it is measured every day.",
    features: [
      ["Journal streak", "Log a trade or record “No Trade Today”."],
      ["Checklist streak", "Use the checklist on trading days."],
      ["Rule streak", "Consecutive trades at or above your setup-score threshold."],
      ["Evening reflection", "A short check-in on plan adherence, mood, confidence and one improvement."],
      ["Weekly report", "Performance breakdown, psychology read and a next-week checklist."],
      ["Morning Mentor", "A morning message that sets a focus for the day."],
      ["Notifications and reminders", "Session, reflection, streak, weekly and mentor reminders."],
    ],
  },
];

/** Pillar F's routine, as scheduled in PRD §9.10–9.14 (IST). */
export const routine = [
  ["07:00", "Morning Mentor", "Sets the focus for the day."],
  ["Pre-trade", "Checklist", "Tick your setup rules; get a confidence grade."],
  ["Each trade", "Journal + rule streak", "Log it, or record “No Trade Today”."],
  ["Evening", "Reflection", "A short check-in on plan, mood and one improvement."],
  ["Weekly", "Weekly report", "Performance, psychology and a next-week checklist."],
] as const;

/* ── 07 Assessment ───────────────────────────────────────────────────────── */

export type ThemeId = "tilt" | "process" | "impulse" | "review" | "overconfidence";

export const assessmentThemes: Record<
  ThemeId,
  { name: string; reflection: string; features: readonly string[] }
> = {
  tilt: {
    name: "Reacting to losses",
    reflection: "Your answers suggest losses may change how you trade next. That is one of the most common patterns traders want to investigate.",
    features: ["Revenge and tilt detection", "Psychology Cost", "Psychology checklist (Revenge)", "Rule streak"],
  },
  process: {
    name: "Process and preparation",
    reflection: "Your answers suggest your rules may not always be checked before a trade. Making the process explicit is often the first step.",
    features: ["Setup Builder", "Pre-trade checklist and confidence grade", "Setup scoring", "Checklist and rule streaks"],
  },
  impulse: {
    name: "Emotional entries",
    reflection: "Your answers suggest some entries may start from emotion rather than plan. Recording entry basis on each trade lets you check whether that is true.",
    features: ["Psychology fields (entry basis, emotion tags)", "Psychology analytics", "Psychology checklist (Impulse, Fear)"],
  },
  review: {
    name: "Review habit",
    reflection: "Your answers suggest reviews and journaling may happen irregularly. A light, regular routine tends to be easier to keep than an occasional deep review.",
    features: ["Screenshot-to-journal", "Evening reflection", "Weekly report", "Journal streak"],
  },
  overconfidence: {
    name: "After a winning run",
    reflection: "Your answers suggest wins may loosen your rules. Comparing self-rated and system-rated trade quality can show whether that happens.",
    features: ["Self-awareness score", "Discipline score and trend", "Psychology checklist (Overconfidence, Overtrading)"],
  },
};

export type AssessmentQuestion = {
  id: string;
  prompt: string;
  options: readonly { label: string; theme: ThemeId | null; weight: number }[];
};

export const assessmentQuestions: readonly AssessmentQuestion[] = [
  {
    id: "loss",
    prompt: "After a losing trade, what usually happens next?",
    options: [
      { label: "I stop and review before trading again", theme: null, weight: 0 },
      { label: "I take the next valid setup as normal", theme: null, weight: 0 },
      { label: "I sometimes enter quickly to win it back", theme: "tilt", weight: 2 },
      { label: "I often increase size or trade more", theme: "tilt", weight: 3 },
    ],
  },
  {
    id: "checklist",
    prompt: "How often do you check your setup rules before entering?",
    options: [
      { label: "Every trade", theme: null, weight: 0 },
      { label: "Most trades", theme: "process", weight: 1 },
      { label: "Only when I remember", theme: "process", weight: 2 },
      { label: "I don't have written rules", theme: "process", weight: 3 },
    ],
  },
  {
    id: "entry",
    prompt: "Thinking about your last ten trades, how many started from emotion — FOMO, boredom, fear of missing a move?",
    options: [
      { label: "None that I can recall", theme: null, weight: 0 },
      { label: "One or two", theme: "impulse", weight: 1 },
      { label: "Three to five", theme: "impulse", weight: 2 },
      { label: "More than five, or I'm not sure", theme: "impulse", weight: 3 },
    ],
  },
  {
    id: "review",
    prompt: "How often do you review your past trades?",
    options: [
      { label: "Every week", theme: null, weight: 0 },
      { label: "Every few weeks", theme: "review", weight: 1 },
      { label: "Only after a big loss", theme: "review", weight: 2 },
      { label: "Rarely or never", theme: "review", weight: 3 },
    ],
  },
  {
    id: "wins",
    prompt: "After a run of winning trades, how do you tend to trade?",
    options: [
      { label: "Exactly the same way", theme: null, weight: 0 },
      { label: "Slightly more relaxed about rules", theme: "overconfidence", weight: 1 },
      { label: "Larger size or more trades", theme: "overconfidence", weight: 2 },
      { label: "I take setups I would normally skip", theme: "overconfidence", weight: 3 },
    ],
  },
  {
    id: "journal",
    prompt: "How consistently do you journal your trades today?",
    options: [
      { label: "Every trade, with notes", theme: null, weight: 0 },
      { label: "Most trades, numbers only", theme: "review", weight: 1 },
      { label: "Occasionally", theme: "review", weight: 2 },
      { label: "I don't journal", theme: "review", weight: 3 },
    ],
  },
];

/* ── 08 Product tour ─────────────────────────────────────────────────────── */

export type TourStop = {
  id: string;
  label: string;
  route: string;
  summary: string;
  callouts: readonly string[];
  /** Placeholder rows, rendered with an "Illustrative demo data" label. */
  sample: readonly (readonly [string, string])[];
  screen: Screen | null;
  note?: string;
};

export const tourStops: readonly TourStop[] = [
  {
    id: "journal",
    label: "Journal",
    route: "/trades",
    summary: "Every trade, newest first, with server-side search and filters and totals for the whole filtered period.",
    callouts: [
      "Search by symbol; filter by direction, date, result, strategy and session.",
      "Header totals cover the whole filtered period, not just loaded rows.",
      "Open any trade for every field, the screenshot, psychology and checklist.",
      "Edit, soft-delete and restore — analytics update right away.",
    ],
    sample: [["Instrument", "EURUSD"], ["Session", "London"], ["Entry basis", "Plan"], ["Setup score", "80%"]],
    screen: { src: "/home/screens/trade-log.webp", alt: "Edgecipline Trade Log: totals for trades, win rate and P&L, direction and period filters, a search box, and a table of trades with date, pair, type, entry basis and P&L.", width: 1900, height: 790 },
  },
  {
    id: "analytics",
    label: "Analytics",
    route: "/analytics",
    summary: "An overview plus focused sections for psychology, patterns, mistakes, discipline and more.",
    callouts: [
      "Wins, losses, average trade and weekly P&L.",
      "Best and worst instruments and a strategy comparison.",
      "Session and time analysis, risk:reward, calendar P&L and drawdown.",
      "Indian mode adds brokerage and tax breakdowns.",
    ],
    sample: [["Best session", "London"], ["Most traded", "NIFTY CE"], ["Avg R:R", "1 : 1.6"], ["Drawdown", "—"]],
    screen: { src: "/home/screens/analytics.webp", alt: "Edgecipline Analytics: KPI cards for total trades, win rate, net P&L, average win and loss, profit factor, drawdown, expectancy and streaks, followed by trade direction, strategy and pair breakdowns.", width: 1900, height: 726 },
  },
  {
    id: "psychology",
    label: "Psychology",
    route: "/analytics/psychology-cost",
    summary: "How mood, confidence, emotions and broken rules relate to your recorded results.",
    callouts: [
      "Psychology Cost: FOMO, revenge, fear, greed and broken rules.",
      "Psychology timeline by day and week.",
      "Revenge and tilt flags.",
      "Self-awareness score: self-rated vs system-rated quality.",
    ],
    sample: [["FOMO", "4 trades"], ["Revenge", "2 trades"], ["Broken rules", "3 trades"], ["Mood avg", "3.4 / 5"]],
    screen: { src: "/home/screens/psychology-cost.webp", alt: "Edgecipline Psychology Cost Calculator: a psychology cost score, the emotional states with the largest recorded cost and their trade counts, and cards for biggest behavioural cost, why it is expensive, recommended fix and potential recovery.", width: 1900, height: 696 },
  },
  {
    id: "coach",
    label: "AI Coach",
    route: "/coach",
    summary: "Ask questions about your own trading. Answers are grounded in your recorded trades and reviews, and end in one action.",
    callouts: [
      "Uses your recent trades, streaks, reflections, latest weekly report, analytics, psychology and DNA.",
      "Start from an insight, a trade, a reflection or a report — or ask freely.",
      "Never invents numbers and never gives signals.",
      "Free plan: 5 questions per week. A failed answer is not counted.",
    ],
    sample: [["You asked", "Why do my Friday trades go worse?"], ["Grounded in", "Your last 20 trades"], ["Ends with", "One concrete action"]],
    screen: { src: "/home/screens/ai-coach.webp", alt: "Edgecipline AI Coach: a list of saved coach conversations, a 5 of 5 weekly question counter, quick prompts such as Biggest leak and Biggest strength, and a message box.", width: 1900, height: 764 },
  },
  {
    id: "dna",
    label: "Trading DNA",
    route: "/trading-dna",
    summary: "An AI report of your strengths, weaknesses, best setup and session, and risk style.",
    callouts: [
      "Choose a 30, 90 or 365-day window.",
      "Quarterly comparison shows how you are evolving.",
      "Generated in the background; can be regenerated once every 24 hours.",
      "Share a Trading DNA card.",
    ],
    sample: [["Window", "90 days"], ["Best setup", "Pullback"], ["Risk style", "Conservative"]],
    screen: { src: "/home/screens/trading-dna.webp", alt: "Edgecipline Trading DNA Engine: a behavioural summary, best session, instrument and emotion, and cards for trading identity, what it means, why it matters, action plan and expected outcome.", width: 1900, height: 792 },
  },
];

/* ── 10 Outcomes ─────────────────────────────────────────────────────────── */

export const outcomes = [
  ["Less journaling friction", "A screenshot replaces most of the typing, so recording every trade is realistic."],
  ["Awareness of your patterns", "See which setups, sessions and behaviours appear in your own history."],
  ["Structured reviews", "An evening check-in and a weekly report give review a fixed shape."],
  ["Concrete next actions", "Insights and coach answers end in one specific thing to work on."],
] as const;

/* ── 11 Pricing (PRD v3.0 §8.1, §8.5) ────────────────────────────────────── */

export const freePlan = {
  name: "Free",
  price: "₹0",
  term: "Lifetime",
  lines: [
    "2 Forex + 2 Indian trades, lifetime",
    "Screenshot uploads and manual entries share the quota",
    "5 AI Coach questions per week",
    "Full analytics on your own trades",
    "Weekly reports and Trading DNA",
  ],
} as const;

export const proPlans = [
  { term: "1 month", days: 30, price: "₹349", perMonth: "₹349 / month" },
  { term: "3 months", days: 90, price: "₹899", perMonth: "about ₹300 / month" },
  { term: "6 months", days: 180, price: "₹1,499", perMonth: "about ₹250 / month" },
] as const;

export const proLines = [
  "Unlimited trades in both markets",
  "Unlimited AI Coach questions",
] as const;

/* ── 12 FAQ preview ──────────────────────────────────────────────────────── */

export const homeFaq = [
  {
    id: "what",
    q: "What is Edgecipline?",
    a: PRODUCT_DEFINITION,
  },
  {
    id: "markets",
    q: "Which markets does it support?",
    a: "Forex and Indian markets. Indian Market mode supports stocks and options with segment, instrument type, underlying, CE/PE, strike, expiry, lot size, exchange, brokerage, STT and taxes. Each market keeps its own journal, analytics and quota.",
  },
  {
    id: "screenshot",
    q: "How does screenshot extraction work?",
    a: "Upload a broker screenshot and OCR and AI extract the trade. A screenshot with several trades becomes several entries. You review every extracted field — with a confidence score — and correct anything before saving. Non-trade images are rejected without using your quota.",
  },
  {
    id: "manual",
    q: "Can I enter trades manually?",
    a: "Yes. Manual entry records the same trade and psychology fields when you don't have a screenshot.",
  },
  {
    id: "coach",
    q: "What does the AI Coach do?",
    a: "It answers questions using your own recorded trades, streaks, reflections, weekly report, analytics, psychology and Trading DNA. It never invents numbers, never gives signals, and ends with one concrete action.",
  },
  {
    id: "dna",
    q: "What is Trading DNA?",
    a: "An AI report of your strengths, weaknesses, best setup and session, and risk style, for a 30, 90 or 365-day window, with a quarterly comparison. You can share it as a card.",
  },
  {
    id: "signals",
    q: "Does Edgecipline give signals or predictions?",
    a: "No. Edgecipline never gives signals, predictions, price targets or financial advice. Its analytics and coaching are educational and based only on your own recorded data.",
  },
  {
    id: "launch",
    q: "When can I use it?",
    a: "The public launch is coming soon. Leave your email under “Get launch updates” and we'll let you know when it happens.",
  },
  {
    id: "pricing",
    q: "Is there a free plan?",
    a: "Yes. The Free plan includes 2 trades per market (Forex and Indian), lifetime, shared between screenshot uploads and manual entries, plus 5 AI Coach questions per week. Pro is ₹349 for 1 month, ₹899 for 3 months or ₹1,499 for 6 months.",
  },
  {
    id: "privacy",
    q: "What happens to my trade data?",
    a: "Your data is scoped to your account, and you can permanently delete your account and its data from inside the app. Edgecipline does not connect to your broker account — trades come from the screenshots you upload or the entries you type. See the Privacy Policy for details.",
  },
] as const;
