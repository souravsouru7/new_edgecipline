"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

import s from "./home.module.css";

/**
 * Blueprint §2 navigation: logo left; Features, How It Works, Markets, Pricing
 * and About in the middle; Get Launch Updates on the right.
 *
 * "Get Launch Updates" links to #waitlist, which the global WaitlistDialog
 * (app/layout.tsx) intercepts to open the real sign-up form in place.
 */
const links = [
  ["Features", "#features"],
  ["How It Works", "#how-it-works"],
  ["Markets", "/features#dual-market"],
  ["Pricing", "#pricing"],
  ["About", "/about"],
] as const;

export function HomeHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      button?.focus();
    };
  }, [open]);

  return (
    <header className={s.header} data-anim="header">
      <span className={s.progressBar} data-anim="progress" aria-hidden="true" />
      <div className={s.headerInner}>
        <Link href="/" className={s.brand} aria-label="Edgecipline home">
          <Image src="/brand/mark.webp" alt="" width={30} height={37} priority />
          <span className={s.brandWord}>EDGE<b>CIPLINE</b></span>
        </Link>
        <nav className={s.nav} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className={`${s.btn} ${s.btnSmall} ${s.headerCta}`} href="#waitlist" data-magnetic="">
          Get Launch Updates <ArrowRight size={15} aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          type="button"
          className={s.menuToggle}
          aria-expanded={open}
          aria-controls="home-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="home-drawer" ref={drawer} className={s.drawer} aria-label="Mobile navigation">
          {links.map(([label, href], i) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              <span className={s.drawerNum}>0{i + 1}</span>{label}
            </a>
          ))}
          <a className={s.btn} href="#waitlist" onClick={() => setOpen(false)}>
            Get Launch Updates <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
