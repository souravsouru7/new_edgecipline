import Image from "next/image";
import Link from "next/link";

import { BRAND_SIGNOFF, CONTACT_EMAIL, HEADQUARTERS_DISPLAY, LEGAL_NAME } from "@/data/brand";
import { socials } from "@/data/contact";
import s from "./home.module.css";

const groups = [
  ["Product", [["Features", "/features"], ["Pricing", "/pricing"], ["FAQ", "/faq"], ["Blog", "/blog"]]],
  ["Company", [["About", "/about"], ["Founders", "/founders"], ["Our Story", "/story"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms", "/terms"]]],
] as const;

export function HomeFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.footerTop}>
        <div className={s.footerBrand}>
          <Image src="/brand/logo.webp" alt="Edgecipline" width={84} height={96} />
          <p className={s.signoff}>{BRAND_SIGNOFF}</p>
          <p className={s.footerNote}>
            Analytics and coaching are educational and based on your own recorded data. Edgecipline does not give signals, predictions or financial advice.
          </p>
        </div>
        {groups.map(([title, items]) => (
          <nav key={title} aria-label={`${title} links`} className={s.footerCol}>
            <p>{title}</p>
            {items.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        ))}
        <div className={s.footerCol}>
          <p>Follow</p>
          {socials.map((social) => (
            <a key={social.id} href={social.href} target="_blank" rel="me noopener">
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <div className={s.footerBottom}>
        <span>© 2026 {LEGAL_NAME} · {HEADQUARTERS_DISPLAY}</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
