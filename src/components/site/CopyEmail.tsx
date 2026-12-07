"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import p from "./pages.module.css";

/** An email address with a one-tap copy button (falls back to selecting it). */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className={p.copyRow}>
      <a href={`mailto:${email}`} className={p.copyMail} id="copy-email">{email}</a>
      <button
        type="button"
        className={p.copyBtn}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          } catch {
            const el = document.getElementById("copy-email");
            if (el) window.getSelection()?.selectAllChildren(el);
          }
        }}
      >
        {done ? <><Check size={15} aria-hidden="true" />Copied</> : <><Copy size={15} aria-hidden="true" />Copy</>}
      </button>
    </div>
  );
}
