/**
 * Tiny event bus between the hero laptop (HeroDevice), the loading opener
 * (HomeOpener) and the motion layer (HomeMotion).
 *
 *   hero progress  HeroDevice → opener   (0..1, real loading stages)
 *   hero ready     HeroDevice → opener   (first 3D frame, or no 3D at all)
 *   opener done    opener → everyone     (overlay gone: start the intro)
 *
 * Flags on `window` cover the race where an event fires before a listener
 * has been attached.
 */

const HERO_PROGRESS = "home:hero-progress";
const HERO_READY = "home:hero-ready";
const OPENER_DONE = "home:opener-done";

type Flags = { __homeHeroReady?: boolean; __homeOpenerDone?: boolean; __homeHeroProgress?: number };
const flags = () => window as unknown as Flags;

export function heroProgress(value: number) {
  flags().__homeHeroProgress = Math.max(flags().__homeHeroProgress ?? 0, value);
  window.dispatchEvent(new CustomEvent(HERO_PROGRESS, { detail: value }));
}

export function heroReady() {
  if (flags().__homeHeroReady) return;
  flags().__homeHeroReady = true;
  heroProgress(1);
  window.dispatchEvent(new Event(HERO_READY));
}

export function openerDone() {
  if (flags().__homeOpenerDone) return;
  flags().__homeOpenerDone = true;
  window.dispatchEvent(new Event(OPENER_DONE));
}

export const isHeroReady = () => !!flags().__homeHeroReady;
export const isOpenerDone = () => !!flags().__homeOpenerDone;
export const lastHeroProgress = () => flags().__homeHeroProgress ?? 0;

export function onHeroProgress(fn: (v: number) => void) {
  const h = (e: Event) => fn((e as CustomEvent<number>).detail);
  window.addEventListener(HERO_PROGRESS, h);
  return () => window.removeEventListener(HERO_PROGRESS, h);
}

export function onHeroReady(fn: () => void) {
  window.addEventListener(HERO_READY, fn);
  return () => window.removeEventListener(HERO_READY, fn);
}

export function whenOpenerDone() {
  return new Promise<void>((resolve) => {
    if (isOpenerDone()) return resolve();
    window.addEventListener(OPENER_DONE, () => resolve(), { once: true });
  });
}

/** Reset on client navigation away and back (flags live on window). */
export function resetHomeFlags() {
  const f = flags();
  f.__homeHeroReady = false;
  f.__homeOpenerDone = false;
  f.__homeHeroProgress = 0;
}
