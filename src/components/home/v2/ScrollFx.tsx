"use client";

import { useEffect } from "react";

/**
 * Homepage scroll effects. Content is fully visible without this script:
 * the hidden "before" state only applies once `html[data-fx]` is set here,
 * and never under prefers-reduced-motion.
 *
 *   [data-r]         fades/rises in when it scrolls into view (once)
 *   style --i        stagger index inside a group
 *   [data-parallax]  receives --p (px scrolled) for gentle hero parallax
 */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.dataset.fx = "on";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));

    const hero = document.querySelector<HTMLElement>("[data-parallax]");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        hero?.style.setProperty("--p", String(y));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      delete root.dataset.fx;
    };
  }, []);

  return null;
}
