import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books.html" },
  { label: "Noir Academy", href: "/noir-academy.html" },
  { label: "Community", href: "/community.html" },
];

export function Seal({
  className = "",
  academy = false,
}: {
  className?: string;
  academy?: boolean;
}) {
  return (
    <img
      src={academy ? "/images/Untitled%20design.png" : "/images/icon.png"}
      alt={academy ? "Noir Academy" : "Anazabeth Fantasy"}
      className={className}
      style={{ objectFit: "contain", borderRadius: "50%" }}
    />
  );
}

export function Wordmark({
  compact = false,
  academy = false,
}: {
  compact?: boolean;
  academy?: boolean;
}) {
  return (
    <Link
      href={academy ? "/noir-academy.html" : "/"}
      className={`wordmark ${compact ? "wordmark-compact" : ""}`}
      aria-label={academy ? "Noir Academy" : "Anazabeth Fantasy — Home"}
    >
      <Seal className="wordmark-seal" academy={academy} />
      <span className="wordmark-type">
        <span>{academy ? "Noir" : "Anazabeth"}</span>
        <small>{academy ? "ACADEMY" : "FANTASY"}</small>
      </span>
    </Link>
  );
}

export function Header({ academy = false }: { academy?: boolean }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark academy={academy} />
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={open ? "primary-nav nav-open" : "primary-nav"}
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? location === "/" || location === "/index.html"
                : location === item.href ||
                  (item.href === "/books.html" && location === "/books") ||
                  (item.href === "/noir-academy.html" &&
                    location === "/noir-academy") ||
                  (item.href === "/community.html" && location === "/community");
            return (
              <Link
                key={item.href}
                className={active ? "nav-link is-active" : "nav-link"}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            className="nav-cta"
            href="/noir-academy.html"
            onClick={() => setOpen(false)}
          >
            Enter the Academy <ArrowUpRight size={14} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Eyebrow({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <p className="eyebrow">
      {number && <span className="eyebrow-number">{number}</span>}
      <span>{children}</span>
    </p>
  );
}

export function OrnateRule({ academy = false }: { academy?: boolean }) {
  return (
    <div className="ornate-rule" aria-hidden="true">
      <span />
      <Seal className="rule-seal" academy={academy} />
      <span />
    </div>
  );
}

export function SiteFooter({ academy = false }: { academy?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Wordmark compact academy={academy} />
          <p>Stories, symbols &amp; the truths that restore.</p>
        </div>
        <div className="footer-links">
          <Link href="/books.html">Books</Link>
          <Link href="/noir-academy.html">Noir Academy</Link>
          <Link href="/community.html">Community &amp; contact</Link>
        </div>
        <a
          className="footer-instagram"
          href="https://www.instagram.com/anazabethfantasyyigmor/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Anazabeth Fantasy</span>
        <span>Revealing through symbol, art &amp; story.</span>
        <a href="#top">Back to the beginning ↑</a>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  academy = false,
}: {
  children: React.ReactNode;
  academy?: boolean;
}) {
  return (
    <div className={academy ? "site-shell academy-shell" : "site-shell"} id="top">
      <Header academy={academy} />
      {children}
      <SiteFooter academy={academy} />
    </div>
  );
}
