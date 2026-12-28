import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books.html" },
  { label: "Noir Academy", href: "/noir-academy.html" },
  { label: "Community", href: "/community.html" },
];

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="27.5" stroke="currentColor" strokeOpacity=".58" />
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeOpacity=".25" strokeDasharray="1 4" />
      <path d="M32 44c-9-6-13-12-12-18 5 1 9 5 12 11 3-6 7-10 12-11 1 6-3 12-12 18Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M32 38c-5-4-7-9-5-14 3 2 5 5 5 9 1-4 3-7 6-9 2 5 0 10-6 14ZM22 42l-5 4m25-4 5 4M32 17v-4m-14 7-3-3m31 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="32" cy="32" r="2" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`wordmark ${compact ? "wordmark-compact" : ""}`} aria-label="Anazabeth Fantasy — Home">
      <Seal className="wordmark-seal" />
      <span className="wordmark-type"><span>Anazabeth</span><small>FANTASY</small></span>
    </Link>
  );
}

export function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={open ? "primary-nav nav-open" : "primary-nav"} aria-label="Main navigation">
          {navigation.map(item => {
            const active = item.href === "/" ? location === "/" || location === "/index.html" : location === item.href || (item.href === "/books.html" && location === "/books") || (item.href === "/noir-academy.html" && location === "/noir-academy") || (item.href === "/community.html" && location === "/community");
            return <Link key={item.href} className={active ? "nav-link is-active" : "nav-link"} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>;
          })}
          <Link className="nav-cta" href="/noir-academy.html" onClick={() => setOpen(false)}>Enter the Academy <ArrowUpRight size={14} /></Link>
        </nav>
      </div>
    </header>
  );
}

export function Eyebrow({ children, number }: { children: React.ReactNode; number?: string }) {
  return <p className="eyebrow">{number && <span className="eyebrow-number">{number}</span>}<span>{children}</span></p>;
}

export function OrnateRule() {
  return <div className="ornate-rule" aria-hidden="true"><span /><Seal className="rule-seal" /><span /></div>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand"><Wordmark compact /><p>Stories, symbols &amp; the truths that restore.</p></div>
        <div className="footer-links"><Link href="/books.html">Books</Link><Link href="/noir-academy.html">Noir Academy</Link><Link href="/community.html">Community &amp; contact</Link></div>
        <a className="footer-instagram" href="https://www.instagram.com/anazabethfantasyyigmor/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Anazabeth Fantasy</span><span>Revealing through symbol, art &amp; story.</span><a href="#top">Back to the beginning ↑</a></div>
    </footer>
  );
}

export function PageShell({ children, academy = false }: { children: React.ReactNode; academy?: boolean }) {
  return <div className={academy ? "site-shell academy-shell" : "site-shell"} id="top"><Header />{children}<SiteFooter /></div>;
}
