import Image from "next/image";
import Link from "next/link";

import { BRAND_SIGNOFF, CONTACT_EMAIL, HEADQUARTERS_DISPLAY, LEGAL_NAME } from "@/data/brand";
import { socials } from "@/data/contact";
import s from "./site.module.css";

/** Blueprint §2: the footer links every main page, the legal pages and the company. */
const groups = [
  ["Product", [["Features", "/features"], ["How It Works", "/how-it-works"], ["Pricing", "/pricing"]]],
  ["Markets", [["Forex", "/forex"], ["Indian Markets", "/indian-markets"]]],
  ["Company", [["About", "/about"], ["Founders", "/founders"], ["FAQ", "/faq"], ["Contact & Support", "/contact"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"], ["Account deletion", "/delete-account"]]],
] as const;

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.footerTop}>
        <div className={s.footerBrand}>
          <Image src="/brand/logo.webp" alt="Edgecipline" width={84} height={96} />
          <p className={s.signoff}>{BRAND_SIGNOFF}</p>
          <p className={s.footerName}>
            <strong>Edgecipline</strong> = Edge + discipline. One word, spelled E-D-G-E-C-I-P-L-I-N-E.
          </p>
          <p className={s.footerNote}>
            Analytics and coaching are educational and based on your own recorded data. Edgecipline does not give signals, predictions or financial advice.
          </p>
          <p className={s.footerSocial}>
            {socials.map((social) => (
              <a key={social.id} href={social.href} target="_blank" rel="me noopener">
                {social.label}
              </a>
            ))}
          </p>
        </div>
        {groups.map(([title, items]) => (
          <nav key={title} aria-label={`${title} links`} className={s.footerCol}>
            <p>{title}</p>
            {items.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        ))}
      </div>
      <div className={s.footerBottom}>
        <span>© 2026 {LEGAL_NAME} · {HEADQUARTERS_DISPLAY}</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
