"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

import s from "./site.module.css";

/**
 * Blueprint §2 navigation: logo left; Features, How It Works, Markets, Pricing
 * and About in the middle; Get Launch Updates on the right. Markets opens a
 * small disclosure menu for Forex and Indian Markets.
 *
 * "Get Launch Updates" links to #waitlist, which the global WaitlistDialog
 * (app/layout.tsx) intercepts to open the real sign-up form in place.
 */
type NavLink = { label: string; href: string; children?: undefined };
type NavGroup = { label: string; href?: undefined; children: readonly { label: string; href: string; note: string }[] };

export const NAV: readonly (NavLink | NavGroup)[] = [
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  {
    label: "Markets",
    children: [
      { label: "Forex", href: "/forex", note: "MT4, MT5, cTrader and any broker history" },
      { label: "Indian Markets", href: "/indian-markets", note: "NSE / BSE stocks and F&O" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [marketsOpen, setMarketsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const markets = useRef<HTMLDivElement>(null);

  // Pages are kept alive between navigations (cacheComponents → <Activity>),
  // so menus must close explicitly whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setMarketsOpen(false);
  }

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

  useEffect(() => {
    if (!marketsOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!markets.current?.contains(e.target as Node)) setMarketsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMarketsOpen(false);
      markets.current?.querySelector<HTMLButtonElement>("button")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [marketsOpen]);

  return (
    <header className={s.header} data-anim="header">
      <span className={s.progressBar} data-anim="progress" aria-hidden="true" />
      <div className={s.headerInner}>
        <Link href="/" className={s.brand}>
          <Image src="/brand/mark.webp" alt="Edgecipline" width={30} height={37} priority />
          <span className={s.brandWord} aria-hidden="true">EDGE<b>CIPLINE</b></span>
        </Link>
        <nav className={s.nav} aria-label="Main navigation">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                ref={markets}
                className={s.navGroup}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMarketsOpen(false);
                }}
              >
                <button
                  type="button"
                  className={s.navGroupBtn}
                  aria-expanded={marketsOpen}
                  aria-controls="nav-markets"
                  data-current={item.children.some((c) => isActive(pathname, c.href)) || undefined}
                  onClick={() => setMarketsOpen((v) => !v)}
                >
                  {item.label} <ChevronDown size={14} aria-hidden="true" />
                </button>
                <div id="nav-markets" className={s.navMenu} hidden={!marketsOpen}>
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} aria-current={isActive(pathname, c.href) ? "page" : undefined}>
                      <strong>{c.label}</strong>
                      <span>{c.note}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <a className={`${s.btn} ${s.btnSmall} ${s.headerCta}`} href="#waitlist" data-magnetic="">
          Get Launch Updates <ArrowRight size={15} aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          type="button"
          className={s.menuToggle}
          aria-expanded={open}
          aria-controls="site-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="site-drawer" ref={drawer} className={s.drawer} aria-label="Mobile navigation">
          {NAV.flatMap<{ label: string; href: string }>((item) => (item.children ? [...item.children] : [item])).map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className={s.drawerNum}>0{i + 1}</span>{item.label}
            </Link>
          ))}
          <Link href="/faq" className={s.drawerMinor} onClick={() => setOpen(false)}>FAQ</Link>
          <Link href="/contact" className={s.drawerMinor} onClick={() => setOpen(false)}>Contact &amp; Support</Link>
          <a className={s.btn} href="#waitlist" onClick={() => setOpen(false)}>
            Get Launch Updates <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
