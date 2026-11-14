import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Site type — the "Editorial" direction approved by the owner:
 *
 *   Bricolage Grotesque  display headlines (variable, optical sizing)
 *   Instrument Serif     italic accent words inside headlines
 *   Plus Jakarta Sans    body / interface (PRD v3 §1.5 brand UI font)
 *   JetBrains Mono       trade data, labels, numbers (PRD v3 §1.5)
 *
 * Exposed as CSS variables on <html> (app/layout.tsx) for every route and the
 * top-level waitlist dialog.
 */
export const bricolage = Bricolage_Grotesque({
  variable: "--home-font-display",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const instrument = Instrument_Serif({
  variable: "--home-font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const jakarta = Plus_Jakarta_Sans({
  variable: "--home-font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  variable: "--home-font-data",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});
