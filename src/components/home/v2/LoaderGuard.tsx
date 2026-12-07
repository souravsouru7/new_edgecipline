"use client";

import { useEffect } from "react";

export const LOADER_KEY = "edg-loader-seen";

/** After the loader has played once, keep it hidden for the rest of the session. */
export function LoaderGuard() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.noloader) return;
    try { sessionStorage.setItem(LOADER_KEY, "1"); } catch { /* storage blocked */ }
    const id = setTimeout(() => { root.dataset.noloader = "1"; }, 3300);
    return () => clearTimeout(id);
  }, []);
  return null;
}
