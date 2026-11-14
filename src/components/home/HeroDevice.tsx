"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import type { Screen } from "@/data/home";
import { heroProgress, heroReady, isOpenerDone } from "@/components/site/home-events";
import s from "@/components/site/site.module.css";

/** Start downloading the 3D engine the moment this module runs on the client
 *  — before hydration finishes — instead of waiting for the effect. */
const scenePromise = typeof window === "undefined" ? null : import("./device-scene");

/**
 * The hero's 3D laptop showing the real Edgecipline app.
 *
 * The real dashboard screenshot is always in the page — it is the
 * accessible content, the no-JavaScript view and the reduced-motion view.
 * On capable devices the three.js scene (device-scene.ts) loads straight away
 * and does all of its heavy work under the loader: every screen decoded and
 * uploaded, reflections built, shaders compiled, two frames rendered. Only
 * then does it report ready, so the hero is revealed with the laptop already
 * live. If anything fails, the screenshot stays and the loader is released.
 *
 * Progress reported to the loader (0..1): engine loaded 0.15, scene build
 * 0.15 → 0.95, first frames 1.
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

    // Static screen only: release the loader once that image is decoded.
    const showStatic = () => {
      const img = el.querySelector("img");
      if (!img) return heroReady();
      const done = () => heroReady();
      if (img.complete) img.decode().then(done, done);
      else {
        img.addEventListener("load", () => img.decode().then(done, done), { once: true });
        img.addEventListener("error", done, { once: true });
      }
    };

    if (!screen) {
      heroReady();
      return;
    }
    const noScene =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator.hardwareConcurrency ?? 4) <= 2 ||
      !document.createElement("canvas").getContext("webgl2");
    if (noScene) {
      showStatic();
      return;
    }

    let destroyed = false;
    let instance: { destroy(): void } | null = null;
    // Returning to the page in this session: the loader is not shown again,
    // so the lid starts open rather than replaying.
    const skipIntro = isOpenerDone();

    (async () => {
      try {
        heroProgress(0.05);
        const { createDeviceScene } = await (scenePromise ?? import("./device-scene"));
        if (destroyed) return;
        heroProgress(0.15);
        const made = await createDeviceScene({
          canvas: cv,
          stage: el,
          screens: [screen, ...cycle],
          mobileScreen,
          skipIntro,
          interactive: window.matchMedia("(pointer: fine)").matches,
          onProgress: (v) => heroProgress(0.15 + v * 0.8),
          onReady: () => {
            if (destroyed) return;
            setReady(true);
            heroReady();
          },
        });
        if (destroyed) made.destroy();
        else instance = made;
      } catch {
        if (!destroyed) showStatic(); // keep the real screenshot, release the loader
      }
    })();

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
              sizes="(max-width: 1080px) 100vw, 60vw"
              priority
            />
          </div>
        )}
        <canvas ref={canvas} className={s.deviceCanvas} aria-hidden="true" />
      </div>
      <figcaption className={s.screenCaption}>
        Real Edgecipline app screens — figures belong to a test account, not to any customer.
      </figcaption>
    </figure>
  );
}
