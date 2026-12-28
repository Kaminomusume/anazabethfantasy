import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, AtSign, BookOpen, Check, Copy, Instagram, Mail, Send, Youtube } from "lucide-react";
import { Eyebrow, OrnateRule, PageShell, Seal } from "../components/Brand";

const colors = [
  { name: "Obsidian", hex: "#0D0D0D", tone: "swatch-obsidian" },
  { name: "Deep Night", hex: "#0C0127", tone: "swatch-night" },
  { name: "Burgundy", hex: "#4B1C26", tone: "swatch-wine" },
  { name: "Amber", hex: "#FF8D06", tone: "swatch-amber" },
  { name: "Dust Rose", hex: "#D99DA0", tone: "swatch-rose" },
];

function ContactForm() {
  const [sent, setSent] = useState(false);
  return <form className="contact-form" onSubmit={event => { event.preventDefault(); setSent(true); }}>
    <div className="form-two"><label>Your name<input type="text" name="name" placeholder="How should we address you?" required /></label><label>Your email<input type="email" name="email" placeholder="you@example.com" required /></label></div>
    <label>What are you reaching out about?<select name="topic" defaultValue="reader"><option value="reader">A note from a reader</option><option value="collaboration">Collaboration</option><option value="press">Press / media</option><option value="other">Something else</option></select></label>
    <label>Your message<textarea name="message" rows={4} placeholder="Write your note here…" required /></label>
    <button className="button button-gold" type="submit">Prepare your message <ArrowUpRight size={15} /></button>
    {sent && <p className="form-note success-note"><Check size={14} /> Your note is ready. Connect an inbox service to receive submissions.</p>}
    <small className="form-disclaimer">This preview form validates your note but does not send or store it yet.</small>
  </form>;
}

export default function Community() {
  const [copied, setCopied] = useState(false);
  const copyPalette = async () => { try { await navigator.clipboard.writeText(colors.map(c => `${c.name}: ${c.hex}`).join("\n")); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } };
  return <PageShell><main className="community-page">
    <section className="page-hero community-hero"><div className="page-hero-text"><Eyebrow number="A NOTE TO THE WORLD">Readers · kindred minds · collaborators</Eyebrow><h1>Find your<br /><em>constellation.</em></h1><p>A quiet corner for the curious, the readers, and everyone looking for a new way to see.</p><div className="breadcrumb"><a href="/">Home</a><span>/</span><span>Community</span></div></div><div className="community-hero-mark"><Seal /><span>COME AS<br />YOU ARE</span></div></section>
    <section className="section socials-section"><div className="section-heading-row"><div><Eyebrow number="01 / FIND THE SIGNAL">Around the web</Eyebrow><h2>Where the story <em>continues.</em></h2></div><p className="section-intro">The Instagram profile appears in the brand book. The other destinations below are placeholders for your official channel links.</p></div><div className="social-list">
      <a className="social-row social-real" href="https://www.instagram.com/anazabethfantasyyigmor/" target="_blank" rel="noreferrer"><span className="social-icon"><Instagram size={21} /></span><span className="social-copy"><small>VISUAL NOTES · VERIFIED HANDLE FROM BRAND BOOK</small><b>Instagram</b><em>@anazabethfantasyyigmor</em></span><ArrowUpRight className="social-arrow" size={19} /></a>
      <a className="social-row" href="https://www.youtube.com/results?search_query=Anazabeth+Fantasy" target="_blank" rel="noreferrer"><span className="social-icon"><Youtube size={21} /></span><span className="social-copy"><small>VIDEO ESSAYS · REFLECTIONS · SHORTS</small><b>YouTube</b><em>Find Anazabeth Fantasy</em></span><ArrowUpRight className="social-arrow" size={19} /></a>
      <a className="social-row" href="https://t.me/" target="_blank" rel="noreferrer"><span className="social-icon"><Send size={20} /></span><span className="social-copy"><small>FREE PDF · INNER CIRCLE</small><b>Telegram</b><em>Add your official channel link</em></span><ArrowUpRight className="social-arrow" size={19} /></a>
    </div></section>
    <section className="contact-section"><div className="contact-intro"><Eyebrow number="02 / OPEN LETTERS">Readers &amp; collaborations</Eyebrow><h2>Every good story<br />begins with <em>hello.</em></h2><p>Send a note about a book, a thoughtful collaboration, press, or the question that stayed with you.</p><div className="contact-direct"><Mail size={15} /><span>Email address will be added here when confirmed.</span></div><div className="contact-watermark"><AtSign size={35} /><span>WRITE<br />WITH CARE</span></div></div><div className="contact-form-wrap"><ContactForm /></div></section>
    <section className="press-section section"><div className="press-header"><div><Eyebrow number="03 / PRESS · MEDIA KIT">A small guide to the world</Eyebrow><h2>For the <em>record.</em></h2></div><span className="press-edition">PUBLIC BRAND NOTE&nbsp; / &nbsp;2026</span></div><div className="press-card"><div className="press-mark"><Seal /><span>ANAZABETH<br /><b>FANTASY</b></span><small>NOCTURNAL ELEGANCE</small></div><div className="press-bio"><span className="press-label">SHORT BIO</span><p>Anazabeth Fantasy is a literary and visual world revealing through symbol, art and story. It brings imagination, critical reflection and restorative truth together in a nocturnal, mythic voice—inviting readers to look again at identity and the stories we inherit.</p><div className="press-type"><span>PLAYFAIR DISPLAY <i>HEADLINES</i></span><span>LATO <i>BODY</i></span><span>CORMORANT GARAMOND <i>ACCENTS</i></span></div></div><div className="press-palette"><div className="press-palette-head"><span className="press-label">CORE PALETTE</span><button onClick={copyPalette} aria-label="Copy brand color palette">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy"}</button></div><div className="swatches">{colors.map(color => <div className="swatch" key={color.hex}><i className={color.tone} /><span>{color.name}</span><small>{color.hex}</small></div>)}</div></div></div><div className="press-footnote"><BookOpen size={14} /><span>Brand essence: grace, depth and restorative truth. Signature light: amber-forged gold.</span><a href="/books.html">Explore the work <ArrowDownRight size={14} /></a></div></section>
    <section className="community-end"><OrnateRule /><p>There is room for you in this story.</p><a href="https://www.instagram.com/anazabethfantasyyigmor/" target="_blank" rel="noreferrer">Follow along <ArrowUpRight size={14} /></a></section>
  </main></PageShell>;
}
