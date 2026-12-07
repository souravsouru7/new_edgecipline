import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";

import p from "@/components/site/pages.module.css";
import { founderPath, founders } from "@/data/founders";

/**
 * Both co-founders as cards: portrait, designation, short bio and a link to
 * each profile. Server-rendered; used on /founders and /about.
 *
 * `headingLevel` keeps the outline correct on whichever page hosts it.
 */
export function FounderCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className={p.founderGrid}>
      {founders.map((f) => (
        <article key={f.slug} className={p.founderCard} data-anim="rise" aria-labelledby={`founder-${f.slug}`}>
          <Link href={founderPath(f)} tabIndex={-1} aria-hidden="true">
            <Image
              className={p.portrait}
              src={f.image.src}
              width={f.image.width}
              height={f.image.height}
              sizes="(max-width: 900px) 100vw, 50vw"
              alt={`Portrait of ${f.name}, ${f.jobTitle} at Edgecipline`}
            />
          </Link>
          <div>
            <p className={p.founderRole}>{f.jobTitle}</p>
            <H id={`founder-${f.slug}`}>
              <Link href={founderPath(f)}>{f.name}</Link>
            </H>
            <p className={p.founderBio}>{f.bio}</p>
            <p className={p.founderLinks}>
              <Link href={founderPath(f)}>
                Read {f.name}’s founder profile <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {f.profiles.map((pr) => (
                <a key={pr.href} href={pr.href} target="_blank" rel="noopener noreferrer">
                  {f.name} on {pr.label} <SquareArrowOutUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
