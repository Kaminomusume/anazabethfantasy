import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Eyebrow, OrnateRule, PageShell } from "../components/Brand";

const cover = "/manus-storage/public/async-images/DJr9Y3GsBg3xHXIr9NCFuL/image-2.webp";
const filters = ["All themes", "Fantasy & Symbolism", "Identity & Restoration", "Essays"];
const concepts = [
  { number: "01", title: "The Lotus & the Iron Key", tag: "Fantasy & Symbolism", state: "Concept shelf", copy: "A symbolic fantasy about the doors we inherit, the ones we lock, and the strange courage it takes to choose a key of your own.", tone: "Burgundy · brass · midnight" },
  { number: "02", title: "A Crown Reclaimed", tag: "Identity & Restoration", state: "Concept shelf", copy: "An intimate reflection on names, inheritance and the slow work of becoming more than the story told about you.", tone: "Dust rose · obsidian · gold" },
  { number: "03", title: "Notes from the Margins", tag: "Essays", state: "Concept shelf", copy: "Short essays on overlooked voices, familiar texts and the questions that make room for a more generous truth.", tone: "Ink · old paper · amber" },
];

export default function Books() {
  const [filter, setFilter] = useState("All themes");
  const [selected, setSelected] = useState<string | null>(null);
  const visible = useMemo(() => filter === "All themes" ? concepts : concepts.filter(item => item.tag === filter), [filter]);
  return <PageShell><main className="books-page">
    <section className="page-hero books-hero"><div className="page-hero-text"><Eyebrow number="THE ANAZABETH ARCHIVE">Stories for the in-between</Eyebrow><h1>Books &amp; <em>worlds.</em></h1><p>Guides, imagined worlds and small invitations to read differently. The shelves are still being written.</p><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Books</span></div></div><div className="books-hero-seal">THE<br /><b>LIBRARY</b><span>OF POSSIBILITY</span></div></section>
    <section className="section shelf-section"><div className="section-heading-row"><div><Eyebrow number="01 / AVAILABLE NOW">A first light on the shelf</Eyebrow><h2>Begin <em>here.</em></h2></div><p className="section-intro">One free guide is currently featured. Further publication details will be added as they are confirmed.</p></div>
      <div className="available-feature"><div className="available-art"><img src={cover} alt="An antique book in warm candlelight" /><span className="cover-ribbon">FREE<br />RESOURCE</span></div><div className="available-info"><span className="status-pill"><i /> Available · Digital guide</span><h3>7 Hidden Truths<br />About Women in <em>Holy Bible</em></h3><p>A thoughtful study guide from Noir Academy on women, scripture and the restorative work of seeing more clearly.</p><div className="book-meta"><span>FORMAT <b>PDF GUIDE</b></span><span>PRICE <b>FREE</b></span><span>FROM <b>NOIR ACADEMY</b></span></div><Link className="button button-gold" href="/noir-academy.html#free-guide">Explore this guide <ArrowUpRight size={15} /></Link><small className="availability-note">PDF access link can be connected when the final file is ready.</small></div></div>
    </section>
    <section className="preorder-strip"><div className="preorder-icon"><BookOpen size={25} /></div><div><Eyebrow number="02 / PRE-ORDER">A door not yet open</Eyebrow><h3>No pre-orders at this time.</h3><p>When a title is ready to meet the world, you will find it here first.</p></div><span className="preorder-stamp">STAY<br />CURIOUS</span></section>
    <section className="section concept-section"><div className="section-heading-row"><div><Eyebrow number="03 / UPCOMING · IN PROGRESS">The pages taking shape</Eyebrow><h2>Still becoming <em>stories.</em></h2></div><p className="section-intro">These are editorial concept seeds—not confirmed release announcements. Follow a theme to explore the directions the world might take.</p></div>
      <div className="filter-toolbar"><span>FILTER BY THEME</span><div className="filter-chips" role="group" aria-label="Filter book concepts by theme">{filters.map(option => <button key={option} className={filter === option ? "filter-chip selected" : "filter-chip"} onClick={() => setFilter(option)}>{option}</button>)}</div></div>
      <div className="concept-list">{visible.map(item => <article className={selected === item.number ? "concept-row expanded" : "concept-row"} key={item.number}><button className="concept-trigger" onClick={() => setSelected(selected === item.number ? null : item.number)} aria-expanded={selected === item.number}><span className="concept-index">{item.number}</span><span className="concept-main"><span className="concept-tag">{item.tag} <i>·</i> {item.state}</span><strong>{item.title}</strong><span className="concept-preview">{item.copy}</span></span><span className="concept-tone">{item.tone}</span><ChevronDown className="concept-chevron" size={17} /></button>{selected === item.number && <div className="concept-detail"><Sparkles size={15} /><span>This idea remains in development. No release date, pre-order or final format has been announced.</span></div>}</article>)}</div>
      <div className="empty-preorder-note"><OrnateRule /><p>Good stories take the time they need.</p><Link className="text-link" href="/community.html">Keep me in the loop <ArrowUpRight size={15} /></Link></div>
    </section>
  </main></PageShell>;
}
