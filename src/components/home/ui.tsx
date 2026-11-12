import Image from "next/image";
import { ImageOff } from "lucide-react";

import type { Screen } from "@/data/home";
import s from "./home.module.css";

/** The numbered marginal annotation that opens every section. */
export function EvidenceLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className={s.label} data-anim="label">
      <span className={s.labelNum}>§{n}</span>
      <span className={s.labelRule} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Small "Illustrative demo data" tag for any sample value on the page. */
export function DemoTag({ children = "Illustrative demo data" }: { children?: React.ReactNode }) {
  return <span className={s.demoTag}>{children}</span>;
}

/**
 * A frame for a real Edgecipline app screenshot.
 *
 * With `screen` set, it shows the supplied image in the app's own light
 * appearance. Without one it renders a deliberately empty, labelled frame —
 * the page never fabricates application UI.
 */
export function ScreenSlot({
  screen,
  name,
  ratio = "16 / 10",
  sizes = "(max-width: 900px) 100vw, 50vw",
  priority = false,
}: {
  screen: Screen | null;
  name: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (screen) {
    return (
      <figure className={s.screenReal}>
        <div className={s.screen} style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
          <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} loading={priority ? "eager" : "lazy"} />
        </div>
        <figcaption className={s.screenCaption}>
          Real Edgecipline screen — values come from a sample account and are shown for illustration only.
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={`${s.screen} ${s.screenEmpty}`} style={{ aspectRatio: ratio }}>
      <div className={s.screenChrome} aria-hidden="true"><i /><i /><i /></div>
      <figcaption>
        <ImageOff size={18} aria-hidden="true" />
        <span className={s.screenTitle}>Real app screenshot pending</span>
        <span className={s.screenName}>{name}</span>
      </figcaption>
    </figure>
  );
}

/** Asset-pack feature icon. Decorative: every use sits next to a text label. */
export function FeatureIcon({ name, size = 28 }: { name: string; size?: number }) {
  return <Image src={`/home/icons/${name}.svg`} alt="" width={size} height={size} className={s.icon} unoptimized />;
}
