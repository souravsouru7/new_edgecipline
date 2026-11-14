import type { ReactNode } from "react";

/**
 * A markdown renderer for exactly the subset the legal documents use:
 * `##` headings, `- ` and `1. ` lists, blank-line-separated paragraphs,
 * `**bold**` and `*emphasis*`. It builds React elements on the server, never
 * HTML strings, so there is no injection surface; anything it does not
 * recognise falls through as a paragraph. Headings are returned alongside the
 * blocks so the page can build its contents list with matching ids.
 */

export type Heading = { id: string; text: string };

/** "The Uncomfortable Truth" → "the-uncomfortable-truth" */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** `**bold**` and `*emphasis*`; everything else is literal text. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*\n]+)\*/g;
  let last = 0;
  let index = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      out.push(<strong key={`${key}-b${index}`}>{match[1]}</strong>);
    } else {
      out.push(<em key={`${key}-i${index}`}>{match[2]}</em>);
    }
    last = match.index + match[0].length;
    index += 1;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function renderMarkdown(markdown: string): { blocks: ReactNode[]; headings: Heading[] } {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  const headings: Heading[] = [];

  /** Items of the list currently being collected, if any. */
  let list: string[] = [];
  let ordered = false;

  const flushList = () => {
    if (!list.length) return;
    const items = list.map((item, i) => (
      <li key={`li-${blocks.length}-${i}`}>{inline(item, `li-${blocks.length}-${i}`)}</li>
    ));
    blocks.push(
      ordered ? (
        <ol key={`ol-${blocks.length}`}>
          {items}
        </ol>
      ) : (
        <ul key={`ul-${blocks.length}`}>
          {items}
        </ul>
      ),
    );
    list = [];
  };

  for (const raw of lines) {
    const line = raw.trim();

    if (!line) {
      flushList();
      continue;
    }

    const heading = /^##\s+(.*)$/.exec(line);
    if (heading) {
      flushList();
      const text = heading[1].trim();
      const id = slugify(text);
      headings.push({ id, text });
      blocks.push(
        <h2 key={`h-${id}`} id={id}>
          {inline(text, `h-${id}`)}
        </h2>,
      );
      continue;
    }

    const bullet = /^-\s+(.*)$/.exec(line);
    if (bullet) {
      if (ordered) flushList();
      ordered = false;
      list.push(bullet[1]);
      continue;
    }

    const numbered = /^\d+\.\s+(.*)$/.exec(line);
    if (numbered) {
      if (!ordered) flushList();
      ordered = true;
      list.push(numbered[1]);
      continue;
    }

    flushList();
    blocks.push(
      <p key={`p-${blocks.length}`}>
        {inline(line, `p-${blocks.length}`)}
      </p>,
    );
  }

  flushList();
  return { blocks, headings };
}
