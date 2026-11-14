"use client";

import { useEffect, useRef } from "react";

import { whenOpenerDone } from "./home-events";

/**
 * The marketing site's motion layer — GSAP (ScrollTrigger, SplitText) + Lenis.
 * Every page renders it once inside SiteShell; hooks that a page does not use
 * simply find nothing to animate. Only the homepage has the loading opener,
 * so only it passes `waitForOpener`.
 *
 * Rules this file keeps:
 *   - Content is fully visible in the server HTML. Starting states are set
 *     here, after mount, so a page without JavaScript is simply static.
 *   - `prefers-reduced-motion: reduce` → nothing runs at all.
 *   - Desktop with a fine pointer gets the full set (Lenis smooth scroll, pins,
 *     the horizontal workflow, cursor tilt, magnetic buttons). Touch and small
 *     screens get lighter reveals and scrubs, with no pinning.
 *   - Native scrolling is kept; Lenis only smooths it, and pins are short.
 *   - Everything is reverted on unmount (gsap.matchMedia().revert()).
 *
 * Elements opt in with `data-anim="…"` attributes so this file never depends
 * on hashed CSS-module class names.
 */

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·";

export function SiteMotion({ waitForOpener = false }: { waitForOpener?: boolean }) {
  // The page root is this marker's parent — no ids, so a page kept mounted
  // (hidden) by a client navigation can never be picked up by mistake.
  const anchor = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root) return;
    let cancelled = false;
    let teardown = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      ScrollTrigger.config({ ignoreMobileResize: true });
      await document.fonts.ready;
      if (cancelled) return;

      const $ = <T extends Element = HTMLElement>(sel: string, scope: Element = root) =>
        Array.from(scope.querySelectorAll<T & Element>(sel)) as T[];
      const one = (sel: string, scope: Element = root) => scope.querySelector<HTMLElement>(sel);

      const mm = gsap.matchMedia(root);

      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          full: "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          // Always true unless reduced motion is on, so phones and tablets
          // still get the lighter set when `full` does not match.
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduce, full } = context.conditions as { reduce: boolean; full: boolean };
          if (reduce) return;
          root.dataset.motion = full ? "full" : "lite";
          const cleanups: Array<() => void> = [];

          /* ── Lenis smooth scroll (desktop only) ───────────────────── */
          let lenis: InstanceType<typeof Lenis> | null = null;
          if (full) {
            const l = new Lenis({
              lerp: 0.085,
              wheelMultiplier: 1,
              smoothWheel: true,
              syncTouch: false,
              anchors: { offset: -76 },
              prevent: (node: HTMLElement) => !!node.closest("dialog, [data-lenis-prevent]"),
            });
            lenis = l;
            // A new page always starts at the top.
            l.scrollTo(0, { immediate: true, force: true });
            const raf = (time: number) => l.raf(time * 1000);
            l.on("scroll", ScrollTrigger.update);
            gsap.ticker.add(raf);
            gsap.ticker.lagSmoothing(0);
            if (waitForOpener) l.stop(); // held still until the opener lifts
            cleanups.push(() => {
              gsap.ticker.remove(raf);
              l.destroy();
            });
          }

          /* ── Pause CSS loops in sections that are off-screen ──────── */
          const idle = new IntersectionObserver(
            (entries) => {
              for (const e of entries) (e.target as HTMLElement).toggleAttribute("data-idle", !e.isIntersecting);
            },
            { rootMargin: "200px 0px" },
          );
          $(":scope > section, [data-anim=marquee]").forEach((el) => idle.observe(el));
          cleanups.push(() => idle.disconnect());

          /* ── Global chrome ────────────────────────────────────────── */
          // The header lives in the shared layout, outside this page's root.
          gsap.fromTo(
            document.querySelector("[data-anim=progress]"),
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
          );
          const header = document.querySelector<HTMLElement>("[data-anim=header]");
          if (header) {
            ScrollTrigger.create({
              start: 40,
              end: "max",
              onToggle: (self) => header.toggleAttribute("data-scrolled", self.isActive),
            });
          }

          $("[data-anim=label]").forEach((label) => {
            gsap.from(label.children, {
              x: -24,
              opacity: 0,
              stagger: 0.08,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: label, start: "top 90%", once: true },
            });
          });

          /* ── 01 Hero: load sequence ───────────────────────────────── */
          const heroTitle = one("[data-anim=hero-title]");
          const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
          if (heroTitle) {
            const split = SplitText.create(heroTitle, { type: "lines,words", mask: "lines", aria: "auto" });
            intro.from(split.words, { yPercent: 115, duration: 1.2, stagger: 0.045 }, 0.1);
          }
          intro.from("[data-anim=hero-fade]", { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.3);

          // The trade-record plate sits below the fold: it builds when reached.
          const plateTl = gsap.timeline({
            paused: true,
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: "[data-anim=plate]", start: "top 85%", once: true },
          });
          plateTl.from("[data-anim=plate] > *", { y: 40, opacity: 0, rotateX: -10, duration: 1.1, stagger: 0.1 }, 0);

          // Trade-record values decode from noise into the real text.
          $("[data-anim=scramble]").forEach((el, i) => {
            const final = el.textContent ?? "";
            const state = { p: 0 };
            plateTl.to(
              state,
              {
                p: 1,
                duration: 0.9,
                ease: "power2.out",
                onUpdate: () => {
                  const shown = Math.floor(state.p * final.length);
                  let out = final.slice(0, shown);
                  for (let c = shown; c < final.length; c++) {
                    out += final[c] === " " ? " " : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
                  }
                  el.textContent = out;
                },
                onComplete: () => { el.textContent = final; },
              },
              0.25 + i * 0.08,
            );
            cleanups.push(() => { el.textContent = final; });
          });

          // Hero texture drifts slower than the page.
          gsap.to("[data-anim=hero-texture]", {
            yPercent: 18,
            ease: "none",
            scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.6 },
          });

          // Cursor tilt on the record + trace plates.
          const plate = one("[data-anim=plate]");
          if (full && plate) {
            const cards = Array.from(plate.children).filter((c) => c.tagName === "DIV") as HTMLElement[];
            const rx = cards.map((c) => gsap.quickTo(c, "rotationX", { duration: 0.6, ease: "power3" }));
            const ry = cards.map((c) => gsap.quickTo(c, "rotationY", { duration: 0.6, ease: "power3" }));
            const move = (e: PointerEvent) => {
              const r = plate.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width - 0.5;
              const y = (e.clientY - r.top) / r.height - 0.5;
              rx.forEach((f) => f(-y * 10));
              ry.forEach((f) => f(x * 12));
            };
            const leave = () => { rx.forEach((f) => f(0)); ry.forEach((f) => f(0)); };
            plate.addEventListener("pointermove", move);
            plate.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              plate.removeEventListener("pointermove", move);
              plate.removeEventListener("pointerleave", leave);
            });
          }

          /* ── Marquee: scroll velocity skews the rows ──────────────── */
          const rows = $("[data-anim=marquee-row]");
          if (rows.length) {
            const skew = rows.map((r) => gsap.quickTo(r, "skewX", { duration: 0.5, ease: "power3" }));
            ScrollTrigger.create({
              trigger: "[data-anim=marquee]",
              start: "top bottom",
              end: "bottom top",
              onUpdate: (self) => {
                const v = gsap.utils.clamp(-10, 10, self.getVelocity() / -250);
                skew.forEach((f, i) => f(i % 2 ? -v : v));
              },
              onLeave: () => skew.forEach((f) => f(0)),
              onLeaveBack: () => skew.forEach((f) => f(0)),
            });
          }

          /* ── Words that light up as you read ──────────────────────── */
          $("[data-anim=words]").forEach((el) => {
            const split = SplitText.create(el, { type: "words", aria: "auto" });
            gsap.fromTo(
              split.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                stagger: 0.08,
                ease: "none",
                scrollTrigger: {
                  trigger: el.closest("section") ?? el,
                  start: "top 75%",
                  end: full ? "center 45%" : "top 10%",
                  scrub: 0.8,
                },
              },
            );
          });

          /* ── Rising headlines (masked word slide) ─────────────────── */
          $("[data-anim=rise-title]").forEach((el) => {
            const split = SplitText.create(el, { type: "lines,words", mask: "lines", aria: "auto" });
            gsap.from(split.words, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.035,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            });
          });

          /* ── Generic staggered rises ──────────────────────────────── */
          const risers = $("[data-anim=rise]");
          gsap.set(risers, { y: 32, opacity: 0 });
          ScrollTrigger.batch(risers, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: "power3.out", overwrite: true }),
          });

          /* ── 03 Missing piece: the record connects ────────────────── */
          const missing = one("[data-anim=missing]");
          if (missing) {
            const nodes = $("[data-node]", missing);
            const links = $("[data-link]", missing);
            const core = one("[data-core]", missing);
            const qs = $("[data-q]", missing);
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: full
                ? {
                    // Pin only the diagram + questions, centred under the
                    // header — the whole section is taller than a screen.
                    trigger: one("[data-anim=missing-grid]", missing) ?? missing,
                    start: "center 54%",
                    end: "+=120%",
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1,
                  }
                : { trigger: missing, start: "top 70%", end: "bottom 70%", scrub: 0.8 },
            });
            const from = [[-160, -120], [160, -120], [-160, 120], [160, 120]];
            if (full) {
              nodes.forEach((n, i) => {
                tl.from(n, { x: from[i][0], y: from[i][1], opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 1 }, i * 0.15);
              });
            } else {
              // Phones: the stacked board plays a cinematic entrance when it
              // arrives — journal card first, then the record cards flip up.
              const board = one("[data-anim=missing-grid]", missing) ?? missing;
              const enter = gsap.timeline({
                defaults: { ease: "expo.out" },
                scrollTrigger: { trigger: board, start: "top 82%", once: true },
              });
              if (core) enter.from(core, { y: 40, scale: 0.88, opacity: 0, duration: 0.9 }, 0);
              enter.from(nodes, { y: 70, rotateX: -38, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.12 }, 0.2);
            }
            tl.fromTo(links, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.18 }, 0.9);
            if (core && full) tl.from(core, { scale: 0.4, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)" }, 1.6);
            qs.forEach((q, i) => tl.fromTo(q, { opacity: 0.25, x: 20 }, { opacity: 1, x: 0, duration: 0.5 }, 1 + i * 0.35));
            const checks = $("[data-check]", missing);
            if (checks.length) tl.fromTo(checks, { opacity: 0.2, x: -8 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.22 }, 1.5);
            const flows = $("[data-flow]", missing);
            if (flows.length) tl.fromTo(flows, { opacity: 0 }, { opacity: 0.9, duration: 0.4 }, 2.1);
          }

          /* ── 04 Is / is not ───────────────────────────────────────── */
          const strikes = $("[data-anim=strike]");
          if (strikes.length) {
            gsap.fromTo(
              strikes,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.6,
                stagger: 0.18,
                ease: "power2.inOut",
                scrollTrigger: { trigger: strikes[0].closest("ul") ?? strikes[0], start: "top 80%", once: true },
              },
            );
          }

          /* ── 05 Screenshot-to-journal: horizontal track (desktop) ─── */
          const hSection = one("[data-anim=hpin]");
          const track = one("[data-anim=htrack]");
          const viewport = track?.parentElement;
          if (hSection && track && viewport) {
            const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: hSection,
                start: full ? "top 64px" : "top 60px",
                end: () => `+=${distance() + window.innerHeight * 0.35}`,
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            tl.to(track, { x: () => -distance(), duration: 1 }, 0);
            tl.fromTo("[data-anim=hbar]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
            $("[data-step]", track).forEach((step, i, all) => {
              tl.fromTo(step, { opacity: 0.35 }, { opacity: 1, duration: 0.12 }, (i / all.length) * 0.75);
            });
          }

          /* ── 06 Pillars: letters fill, index follows ──────────────── */
          const links = $("[data-pillar-link]");
          $("[data-anim=chapter]").forEach((chapter, i) => {
            const letter = one("[data-anim=letter]", chapter);
            if (letter) {
              gsap.fromTo(
                letter,
                { "--fill": "0%" },
                { "--fill": "100%", ease: "none", scrollTrigger: { trigger: chapter, start: "top 75%", end: "top 15%", scrub: 0.6 } },
              );
            }
            ScrollTrigger.create({
              trigger: chapter,
              start: "top 50%",
              end: "bottom 50%",
              onToggle: (self) => {
                if (!self.isActive) return;
                links.forEach((l, j) => l.toggleAttribute("data-active", j === i));
              },
            });
          });
          $("[data-anim=parallax]").forEach((el) => {
            gsap.fromTo(el, { y: 60 }, { y: -30, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
          });
          $("[data-anim=bars]").forEach((wrap) => {
            gsap.fromTo(
              $("[data-bar]", wrap),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.1, stagger: 0.1, ease: "power3.out", transformOrigin: "0% 50%", scrollTrigger: { trigger: wrap, start: "top 85%", once: true } },
            );
          });

          /* ── 13 Final CTA: the sign-off slides behind the form ────── */
          $("[data-anim=drift]").forEach((el, i) => {
            gsap.fromTo(
              el,
              { xPercent: i % 2 ? -30 : 0 },
              { xPercent: i % 2 ? 0 : -30, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 1 } },
            );
          });

          /* ── Magnetic CTAs (desktop) ──────────────────────────────── */
          if (full) {
            $("[data-magnetic]").forEach((btn) => {
              const x = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
              const y = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
              const move = (e: PointerEvent) => {
                const r = btn.getBoundingClientRect();
                x((e.clientX - r.left - r.width / 2) * 0.28);
                y((e.clientY - r.top - r.height / 2) * 0.35);
              };
              const leave = () => { x(0); y(0); };
              btn.addEventListener("pointermove", move);
              btn.addEventListener("pointerleave", leave);
              cleanups.push(() => {
                btn.removeEventListener("pointermove", move);
                btn.removeEventListener("pointerleave", leave);
              });
            });
          }

          // Images and fonts change layout; re-measure once everything is in.
          const refresh = () => ScrollTrigger.refresh();
          if (document.readyState === "complete") requestAnimationFrame(refresh);
          else window.addEventListener("load", refresh, { once: true });
          cleanups.push(() => window.removeEventListener("load", refresh));

          // Everything above was built under the opener. Only the entrance and
          // the scroll engine wait for it, so the reveal has no layout work.
          let live = true;
          (waitForOpener ? whenOpenerDone() : Promise.resolve()).then(() => {
            if (!live) return;
            lenis?.start();
            intro.play();
          });
          cleanups.push(() => { live = false; });

          return () => {
            cleanups.forEach((fn) => fn());
            delete root.dataset.motion;
            header?.removeAttribute("data-scrolled");
          };
        },
      );

      teardown = () => mm.revert();
    })();

    return () => {
      cancelled = true;
      teardown();
    };
  }, [waitForOpener]);

  return <span ref={anchor} hidden />;
}
