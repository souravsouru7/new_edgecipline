import { Inter, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Site type — "Fresh Mint" direction chosen by the owner (Dec 2026):
 *
 *   Plus Jakarta Sans  headings
 *   Inter              body, interface, numbers (tabular figures)
 *
 * Exposed as CSS variables on <html> (app/layout.tsx). The variable names are
 * kept from the earlier type set so the stylesheets did not have to change.
 */
export const jakarta = Plus_Jakarta_Sans({
  variable: "--home-font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const inter = Inter({
  variable: "--home-font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
