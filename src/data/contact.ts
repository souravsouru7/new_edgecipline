/**
 * /contact content: the support address, response time, form topics,
 * official social profiles and company details.
 *
 * ── How the form submits, and why ───────────────────────────────────────────
 * The form posts to `/api/contact`, which validates the submission before
 * writing it to the Firestore `contacts` collection.
 */

import { FOUNDING_YEAR, HEADQUARTERS_DISPLAY, LEGAL_NAME } from "./brand";

export const CONTACT_EMAIL = "support@edgecipline.com";
export const RESPONSE_TIME = "We respond within 24–48 hours on business days.";

export const INTRO =
  "Questions about Edgecipline, launch updates, features, pricing or partnerships — reach out and we’ll respond within 24–48 hours on business days.";

/**
 * Public WhatsApp chat link (https://wa.me/<number>). The app has in-app
 * WhatsApp contact (PRD §9.17), but no public number has been supplied for the
 * website yet — the channel stays hidden until this is set.
 */
export const WHATSAPP_URL: string | null = null;

/** Topics offered in the contact form. */
export const topics = [
  "General question",
  "Launch updates",
  "Product features",
  "Pricing",
  "Partnership / collaboration",
  "Press / media",
  "Other",
] as const;

export type SocialId = "x" | "linkedin" | "instagram" | "youtube";

/**
 * The official social profiles, also listed in the Organization `sameAs`.
 */
export const socials: readonly { id: SocialId; label: string; handle: string; href: string }[] = [
  { id: "x", label: "Twitter / X", handle: "@edgecipline", href: "https://twitter.com/edgecipline" },
  { id: "linkedin", label: "LinkedIn", handle: "edgecipline", href: "https://www.linkedin.com/company/edgecipline" },
  { id: "instagram", label: "Instagram", handle: "@edgecipline", href: "https://www.instagram.com/edgecipline" },
  { id: "youtube", label: "YouTube", handle: "@edgecipline", href: "https://www.youtube.com/@edgecipline" },
] as const;

export const company = {
  name: LEGAL_NAME,
  country: HEADQUARTERS_DISPLAY,
  note: `Founded ${FOUNDING_YEAR} · Building in public`,
} as const;
