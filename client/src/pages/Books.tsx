import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Eyebrow, OrnateRule, PageShell } from "../components/Brand";

const cover = "/images/7_THURTH.png";

const filters = [
  "All themes",
  "Fantasy & Symbolism",
  "Identity & Restoration",
  "Essays",
];

const preOrders = [
  {
    title: "Secretos del Génesis",
    subtitle: "Pre-Order Edition",
    tag: "Identity & Restoration",
    cover: "/images/SECRETOS_DEL_GENESIS.png",
    copy: "A restorative exploration into the origins, symbols, and forgotten nuances of Genesis.",
    cta: "Reserve copy",
    href: "/community.html",
  },
  {
    title: "Tal Como Soy",
    subtitle: "Journal",
    tag: "Identity & Restoration",
    cover: "/images/Tal_Como_Soy.jpg",
    copy: "A reflective journal designed for honest writing, self-discovery, and quiet restoration.",
    cta: "Reserve copy",
    href: "/community.html",
  },
];

const concepts = [
  {
    number: "01",
    title: "Escúchame a Mí",
    tag: "Fantasy & Symbolism",
    state: "Coming Soon",
    cover: "/images/ESCUCHAME_A_MI.jpg",
    copy: "A symbolic narrative set in shadow and candlelight about voice, truth, and awakening.",
    tone: "Obsidian · blue light · amber",
  },
  {
    number: "02",
    title: "Mujeres en la Santa Biblia",
    tag: "Identity & Restoration",
    state: "Coming Soon",
    cover: "/images/MUJERES_EN_LA_SANTA_BIBLIA.jpg",
    copy: "Nacida para ser gloria y corona. A deeper look at the dignity, calling, and stories of women in Scripture.",
    tone: "Burgundy · gold · dark stone",
  },
];

export default function Books() {
  const [filter, setFilter] = useState("All themes");
  const [selected, setSelected] = useState<string | null>(null);
  const visible = useMemo(
    () =>
      filter === "All themes"
        ? concepts
        : concepts.filter((item) => item.tag === filter),
    [filter]
  );

  return (
    <PageShell>
      <main className="books-page">
        <section className="page-hero books-hero">
          <div className="page-hero-text">
            <Eyebrow number="THE ANAZABETH ARCHIVE">
              Stories for the in-between
            </Eyebrow>
            <h1>
              Books &amp; <em>worlds.</em>
            </h1>
            <p>
              Guides, imagined worlds and small invitations to read differently.
            </p>
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Books</span>
            </div>
          </div>
          <div className="books-hero-seal">
            THE
            <br />
            <b>LIBRARY</b>
            <span>OF POSSIBILITY</span>
          </div>
        </section>

        <section className="section shelf-section">
          <div className="section-heading-row">
            <div>
              <Eyebrow number="01 / AVAILABLE NOW">
                A first light on the shelf
              </Eyebrow>
              <h2>
                Begin <em>here.</em>
              </h2>
            </div>
            <p className="section-intro">
              One digital guide is currently available.
            </p>
          </div>

          <div className="available-feature">
            <div className="available-art">
              <img
                src={cover}
                alt="7 Hidden Truths About Women in Holy Bible"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span className="cover-ribbon">
                AVAILABLE
                <br />
                NOW
              </span>
            </div>
            <div className="available-info">
              <span className="status-pill">
                <i /> Available · Digital guide
              </span>
              <h3>
                7 Hidden Truths
                <br />
                About Women in <em>Holy Bible</em>
              </h3>
              <p>
                A thoughtful study guide from Noir Academy on women, scripture
                and the restorative work of seeing more clearly.
              </p>
              <div className="book-meta">
                <span>
                  FORMAT <b>PDF GUIDE</b>
                </span>
                <span>
                  PRICE <b>FREE</b>
                </span>
                <span>
                  FROM <b>NOIR ACADEMY</b>
                </span>
              </div>
              <Link
                className="button button-gold"
                href="/noir-academy.html#free-guide"
              >
                Explore this guide <ArrowUpRight size={15} />
              </Link>
              <small className="availability-note">
                PDF access link available in Noir Academy.
              </small>
            </div>
          </div>
        </section>

        <section className="section shelf-section">
          <div className="section-heading-row">
            <div>
              <Eyebrow number="02 / PRE-ORDER">Reserve your copy</Eyebrow>
              <h2>
                Open for <em>pre-order.</em>
              </h2>
            </div>
            <p className="section-intro">
              Reach out through Community to reserve either edition.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
            }}
          >
            {preOrders.map((book) => (
              <article
                key={book.title}
                style={{
                  border: "1px solid rgba(255, 141, 6, 0.25)",
                  borderRadius: "10px",
                  overflow: "hidden",
                  background: "rgba(18, 16, 20, 0.8)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ aspectRatio: "2 / 3", overflow: "hidden" }}>
                  <img
                    src={book.cover}
                    alt={book.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    flex: 1,
                  }}
                >
                  <span className="status-pill">
                    <i /> Pre-Order · {book.subtitle}
                  </span>
                  <h3 style={{ margin: 0 }}>{book.title}</h3>
                  <p style={{ opacity: 0.8, fontSize: "0.95rem", flex: 1 }}>
                    {book.copy}
                  </p>
                  <Link className="button button-outline" href={book.href}>
                    {book.cta} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section concept-section">
          <div className="section-heading-row">
            <div>
              <Eyebrow number="03 / COMING SOON">
                The pages taking shape
              </Eyebrow>
              <h2>
                Still becoming <em>stories.</em>
              </h2>
            </div>
            <p className="section-intro">
              Upcoming releases currently in preparation. Follow a theme to
              explore what comes next.
            </p>
          </div>

          <div className="filter-toolbar">
            <span>FILTER BY THEME</span>
            <div
              className="filter-chips"
              role="group"
              aria-label="Filter book concepts by theme"
            >
              {filters.map((option) => (
                <button
                  key={option}
                  className={
                    filter === option
                      ? "filter-chip selected"
                      : "filter-chip"
                  }
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="concept-list">
            {visible.map((item) => (
              <article
                className={
                  selected === item.number
                    ? "concept-row expanded"
                    : "concept-row"
                }
                key={item.number}
              >
                <button
                  className="concept-trigger"
                  onClick={() =>
                    setSelected(selected === item.number ? null : item.number)
                  }
                  aria-expanded={selected === item.number}
                >
                  <span className="concept-index">{item.number}</span>
                  <img
                    src={item.cover}
                    alt={item.title}
                    style={{
                      width: "56px",
                      height: "84px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: "1px solid rgba(255,141,6,0.3)",
                      flexShrink: 0,
                    }}
                  />
                  <span className="concept-main">
                    <span className="concept-tag">
                      {item.tag} <i>·</i> {item.state}
                    </span>
                    <strong>{item.title}</strong>
                    <span className="concept-preview">{item.copy}</span>
                  </span>
                  <span className="concept-tone">{item.tone}</span>
                  <ChevronDown className="concept-chevron" size={17} />
                </button>
                {selected === item.number && (
                  <div className="concept-detail">
                    <Sparkles size={15} />
                    <span>
                      This title is coming soon. Join Community to be notified
                      upon release.
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="empty-preorder-note">
            <OrnateRule />
            <p>Good stories take the time they need.</p>
            <Link className="text-link" href="/community.html">
              Keep me in the loop <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
