/**
 * /how-it-works — Blueprint §7: "Upload screenshot or enter manually → review
 * extracted fields → save structured trade and psychology details → analyse
 * performance and patterns → explore coaching and DNA → work on improvements
 * through missions, checklists and reflection."
 *
 * Facts from PRD v4.0 §9, §11 (user flows) and §12.7 (unlock thresholds).
 * Positioning: the coach leads; capture is how the coach is fed.
 */

import { hero, pillars, tourStops, workflowScreens, type Screen } from "./home";

const tour = (id: string) => tourStops.find((t) => t.id === id)?.screen ?? null;

export type Step = {
  id: string;
  name: string;
  title: string;
  text: string;
  points: readonly string[];
  /** Real screen; `null` with `visual: "record"` shows the review facts card. */
  screen: Screen | null;
  visual?: "record" | "routine";
};

export const steps: readonly Step[] = [
  {
    id: "capture",
    name: "Capture",
    title: "Snap your trade — or Quick log it in five taps",
    text: "Pick a screenshot of your broker's trade history, preview it and confirm it is a trade screenshot. In Indian Market mode you choose your broker first, so extraction reads the right layout. No screenshot? Quick log records a trade in five taps, and logging is never paywalled.",
    points: [
      "Your AI read allowance is checked before any extraction runs.",
      "Images that are not trade screenshots are rejected without saving anything or using an AI read.",
      "Progress shows as uploading, queued, processing, then completed or failed.",
    ],
    screen: workflowScreens.upload,
  },
  {
    id: "review",
    name: "Review",
    title: "Check every extracted field",
    text: "OCR and AI read the image. A screenshot with several trades becomes several entries. Each field is shown with a confidence score, and you correct anything before it is saved.",
    points: [
      "You stay in control of the record — nothing is saved until you confirm.",
      "A failed extraction never uses an AI read, and you can retry.",
      "If extraction takes longer than expected, the app says so and offers a retry.",
    ],
    screen: null,
    visual: "record",
  },
  {
    id: "save",
    name: "Save",
    title: "Save a structured trade, with the why behind it",
    text: "Add psychology details — entry basis, mood, confidence, emotion tags, mistake and lesson — and tick the setup rules you followed to get a setup score. The trade joins your journal.",
    points: [
      "Forex and Indian journals are kept fully separate.",
      "Retried saves never create duplicates.",
      "Edit, delete and restore at any time; analytics update right away.",
    ],
    screen: tour("journal"),
  },
  {
    id: "analyse",
    name: "Analyse",
    title: "See where results come from",
    text: "The dashboard and analytics break your results down by instrument, strategy, session, time, risk and psychology — all calculated from the trades you recorded.",
    points: [
      "Performance overview, strategy league, session and time, risk:reward, calendar P&L and drawdown.",
      "Psychology Cost: the P&L lost on trades tagged FOMO, revenge, fear, greed or broken rules.",
      "Indian mode adds a brokerage, STT and tax breakdown.",
    ],
    screen: tour("analytics"),
  },
  {
    id: "coach",
    name: "Coach",
    title: "Ask what your data means",
    text: "The Intelligence Hub answers five questions from your journal, the AI Coach feed ranks what matters, Trading DNA summarises your trading profile, and AI Coach Chat answers your own questions about your own trades.",
    points: [
      "Coaching never gives signals, predictions or price targets.",
      "It never invents numbers — and every answer ends with one concrete action.",
      "Modules without enough data say how much more they need.",
    ],
    screen: pillars.find((p) => p.id === "coaching")?.screen ?? null,
  },
  {
    id: "improve",
    name: "Improve",
    title: "Work on one thing at a time",
    text: "Pick a mission for your weakest area, run the pre-trade checklist, keep your streaks and close each day with a 30-second reflection. The weekly report turns the week into a next-week checklist.",
    points: [
      "Up to three active missions; progress updates automatically.",
      "Journal, checklist and rule streaks reward process, not P&L.",
      "Broken streaks are treated as information, never as failure.",
    ],
    screen: null,
    visual: "routine",
  },
];

/** PRD §11.1 steps 7–8: the daily and weekly loops. */
export const dailyLoop = [
  ["07:00", "Morning Mentor", "A message that sets one focus for the day."],
  ["Open Home", "Pre-market Plan (Pro)", "What to avoid today and three rules, from your own losses."],
  ["Before trading", "Pre-trade checklist", "Tick your setup rules; get an A+, Moderate or Low grade."],
  ["After each trade", "Log it", "Snap a screenshot or Quick log — or tap “No Trade Today”."],
  ["Evening", "Reflection", "Plan followed? Mood, confidence, one improvement. About 30 seconds."],
  ["Next morning", "Mind Score", "Your psychology score — never P&L — moves with what you did."],
] as const;

export const weeklyLoop = [
  ["Weekly report", "Performance breakdown, psychology read and a next-week checklist."],
  ["Pick a mission", "A specific behaviour for your weakest area, tracked automatically."],
  ["Act on the priority", "Start next week with the priority action from your coach snapshot."],
] as const;

/** PRD §12.7: Intelligence unlock thresholds (approximate). */
export const unlocks = [
  ["What makes me money?", "Trading DNA and patterns", "about 20 trades"],
  ["What costs me money?", "Psychology Cost", "about 10 tagged trades"],
  ["What should I improve?", "Self-awareness and discipline", "about 15 rated trades"],
  ["How am I evolving?", "Psychology timeline", "about 2 weeks of data"],
  ["What should I do now?", "AI Coach feed", "about 10 trades"],
] as const;

/** PRD §6.3 + §9.4 + §9.12: failures are honest and recoverable. */
export const honesty = [
  ["A failed extraction is free", "If extraction fails, nothing is saved and no AI read is used. Retry when you are ready."],
  ["A failed coach answer is refunded", "If the AI fails to answer, the question is not counted, and you can retry in place."],
  ["Errors in plain language", "Upstream AI errors are translated into plain messages that say what failed — never raw provider text."],
  ["No guessing with thin data", "An insight that needs more trades shows a locked state with what is needed, instead of inventing a pattern."],
] as const;

/** PRD §9.4: what the review screen shows before anything is saved. */
export const reviewFacts = [
  ["Every extracted field", "Shown before saving"],
  ["Confidence score", "Shown with the extraction"],
  ["Corrections", "Edit any field first"],
  ["Several trades in one image", "Become several entries"],
  ["Not a trade screenshot", "Rejected, no AI read used"],
  ["Extraction fails", "No AI read used, retry"],
] as const;

export { hero };
