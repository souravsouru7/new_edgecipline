import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/data/brand";

/**
 * robots.txt
 *
 * Every page on the site is public marketing content, so all of it is
 * crawlable — there are no authenticated routes and no user-facing data here.
 * Only /api/ is excluded. CSS, JavaScript, images, and the social card remain
 * crawlable so bots can render the same page users see.
 */
export default function robots(): MetadataRoute.Robots {
  // Crawlers need the CSS, JavaScript and image resources referenced by pages
  // to render them accurately. Only the POST-only form endpoints are excluded.
  const allowAll = { allow: "/", disallow: "/api/" };

  return {
    rules: [
      { userAgent: "*", ...allowAll },
      { userAgent: "Googlebot", ...allowAll },
      { userAgent: "Bingbot", ...allowAll },
      // AI search and assistant crawlers: allowed on purpose, so answer
      // engines (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple
      // Intelligence, Meta AI) can read and cite Edgecipline accurately.
      { userAgent: "OAI-SearchBot", ...allowAll },
      { userAgent: "ChatGPT-User", ...allowAll },
      { userAgent: "GPTBot", ...allowAll },
      { userAgent: "ClaudeBot", ...allowAll },
      { userAgent: "Claude-User", ...allowAll },
      { userAgent: "Claude-SearchBot", ...allowAll },
      { userAgent: "Claude-Web", ...allowAll },
      { userAgent: "anthropic-ai", ...allowAll },
      { userAgent: "PerplexityBot", ...allowAll },
      { userAgent: "Perplexity-User", ...allowAll },
      { userAgent: "Google-Extended", ...allowAll },
      { userAgent: "GoogleOther", ...allowAll },
      { userAgent: "Applebot", ...allowAll },
      { userAgent: "Applebot-Extended", ...allowAll },
      { userAgent: "Meta-ExternalAgent", ...allowAll },
      { userAgent: "Meta-ExternalFetcher", ...allowAll },
      { userAgent: "Amazonbot", ...allowAll },
      { userAgent: "DuckAssistBot", ...allowAll },
      { userAgent: "MistralAI-User", ...allowAll },
      { userAgent: "cohere-ai", ...allowAll },
      { userAgent: "YouBot", ...allowAll },
      { userAgent: "CCBot", ...allowAll },
      { userAgent: "DuckDuckBot", ...allowAll },
      { userAgent: "Slurp", ...allowAll },
      { userAgent: "ia_archiver", ...allowAll },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    // Host takes a bare hostname, not a URL.
    host: new URL(absoluteUrl("/")).host,
  };
}
