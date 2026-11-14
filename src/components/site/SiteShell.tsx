import { ViewTransition } from "react";

import { SiteMotion } from "./SiteMotion";
import { LaunchCta } from "./blocks";

/**
 * A page's content frame. The persistent chrome — skip link, header, <main>
 * and footer — lives in app/layout.tsx, so it is rendered once and survives
 * client navigations (with `cacheComponents`, earlier pages stay mounted but
 * hidden, so per-page chrome would duplicate ids). Each page renders this:
 * its sections, the closing "Get launch updates" section, and the motion
 * layer, which animates only this page.
 *
 * Navigation between pages is a view transition: the old page fades out and
 * the new one rises in, while the header and footer stay perfectly still
 * (see `page-in` / `page-out` in site-global.css). Browsers without the View
 * Transitions API simply swap pages.
 *
 * `launchCta` is the §-number for the closing section; `false` omits it.
 */
export function SiteShell({
  children,
  launchCta,
  className,
  before,
  waitForOpener = false,
}: {
  children: React.ReactNode;
  launchCta: string | false;
  className?: string;
  /** Rendered first (the homepage's loading opener). */
  before?: React.ReactNode;
  waitForOpener?: boolean;
}) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className={className}>
        {before}
        <SiteMotion waitForOpener={waitForOpener} />
        {children}
        {launchCta !== false && <LaunchCta n={launchCta} />}
      </div>
    </ViewTransition>
  );
}
