"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import type { Screen } from "@/data/home";
import { heroProgress, heroReady } from "./home-events";
import s from "./home.module.css";

/**
 * The hero's 3D laptop showing the real Edgecipline app.
 *
 * The real dashboard screenshot is always in the page — it is the
 * accessible content, the no-JavaScript view and the reduced-motion view.
 * On capable devices the three.js scene (device-scene.ts) is loaded lazily
 * once the stage is near the viewport, and fades in over the screenshot after
 * its first frame. If anything fails, the screenshot simply stays.
 */
export function HeroDevice({
  screen,
  cycle,
  mobileScreen,
}: {
  screen: Screen | null;
  /** Further real screens the laptop moves through once open. */
  cycle: Screen[];
  mobileScreen: Screen | null;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = stage.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    if (!screen) {
      heroReady();
      return;
    }
    // No 3D on this device → tell the opener straight away.
    const noScene =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator.hardwareConcurrency ?? 4) <= 2 ||
      !document.createElement("canvas").getContext("webgl2");
    if (noScene) {
      heroReady();
      return;
    }

    let destroyed = false;
    let instance: { destroy(): void } | null = null;

    const start = async () => {
      try {
        heroProgress(0.2);
        const { createDeviceScene } = await import("./device-scene");
        if (destroyed) return;
        heroProgress(0.55);
        const made = await createDeviceScene({
          canvas: cv,
          stage: el,
          screens: [screen, ...cycle],
          mobileScreen,
          interactive: window.matchMedia("(pointer: fine)").matches,
          onProgress: (v) => heroProgress(0.55 + v * 0.4),
          onReady: () => {
            if (destroyed) return;
            setReady(true);
            heroReady();
          },
        });
        if (destroyed) made.destroy();
        else instance = made;
      } catch {
        heroReady(); // keep the static screenshot, release the opener
      }
    };

    // The hero is on screen at load, so start straight away.
    void start();

    return () => {
      destroyed = true;
      instance?.destroy();
    };
  }, [screen, cycle, mobileScreen]);

  return (
    <figure className={s.deviceFigure}>
      <div ref={stage} className={s.deviceStage} data-ready={ready || undefined}>
        {screen && (
          <div className={s.deviceFallback}>
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="(max-width: 1320px) 100vw, 1320px"
            />
          </div>
        )}
        <canvas ref={canvas} className={s.deviceCanvas} aria-hidden="true" />
      </div>
      <figcaption className={s.screenCaption}>
        Real Edgecipline screens — values come from a sample account and are shown for illustration only.
      </figcaption>
    </figure>
  );
}
