import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Eyebrow, OrnateRule, PageShell, Seal } from "../components/Brand";

const hero = "/manus-storage/public/async-images/DJr9Y3GsBg3xHXIr9NCFuL/image-1.webp";
const guideImage = "/manus-storage/public/async-images/DJr9Y3GsBg3xHXIr9NCFuL/image-2.webp";

function CommunityForm() {
  const [submitted, setSubmitted] = useState(false);
  return <form className="newsletter-form" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <label className="sr-only" htmlFor="home-email">Your email address</label>
    <input id="home-email" type="email" placeholder="Your email address" required />
    <button type="submit" aria-label="Join the list"><ArrowRight size={18} /></button>
    {submitted && <p className="form-note">Thank you. The sign-up form is ready for an email-list connection.</p>}
  </form>;
}

export default function Home() {
  return <PageShell>
    <main>
      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,7,10,.98) 0%, rgba(8,7,10,.82) 36%, rgba(8,7,10,.22) 76%, rgba(8,7,10,.3) 100%), linear-gradient(0deg, rgba(8,7,10,.65), transparent 38%), url(${hero})` }}>
        <div className="hero-grain" />
        <div className="hero-content">
          <Eyebrow number="A LITERARY ATELIER">Fantasy · identity · restoration</Eyebrow>
          <h1>Some truths<br />bloom <em>after dark.</em></h1>
          <p className="hero-copy">Enter a world where stories become mirrors, symbols become keys, and the light reveals what was always there.</p>
          <div className="hero-actions"><Link className="button button-gold" href="/books.html">Explore books <ArrowUpRight size={16} /></Link><Link className="button button-outline" href="/noir-academy.html">Enter Noir Academy <ArrowRight size={16} /></Link></div>
          <div className="hero-caption"><span className="caption-line" /><span>Read beyond the story you were given.</span></div>
        </div>
        <div className="hero-seal"><Seal /><span>ANAZABETH<br />FANTASY</span></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO REVEAL</span><ArrowDown size={14} /></a>
        <span className="hero-index">EST. IN IMAGINATION&nbsp; · &nbsp;01—04</span>
      </section>

      <div className="marquee-band" aria-label="Brand themes"><div>SYMBOL <i>✳</i> STORY <i>✳</i> IDENTITY <i>✳</i> RESTORATION <i>✳</i> TRUTH <i>✳</i> SYMBOL <i>✳</i> STORY <i>✳</i> IDENTITY <i>✳</i> RESTORATION <i>✳</i> TRUTH <i>✳</i></div></div>

      <section className="section about-section" id="about">
        <div className="about-side"><Eyebrow number="01 / THE AUTHOR">The maker behind the myths</Eyebrow><div className="about-ornament"><Seal /><span>ART<br />AS<br />REVELATION</span></div></div>
        <div className="about-copy"><h2>Beauty can open<br />a <em>braver question.</em></h2><p className="lead">Anazabeth Fantasy is a creative world for readers who sense there is more beneath the surface.</p><p>Through symbolic art, imaginative storytelling and thoughtful inquiry, Anazabeth explores identity, restoration and the ideas we inherit—meeting them with tenderness, dignity and a clear eye.</p><p>Not a lecture. Not an easy answer. An invitation to look again.</p><Link className="text-link" href="/community.html">Discover the world <ArrowUpRight size={15} /></Link></div>
        <div className="about-quote"><span className="quote-mark">“</span><p>Revealing through<br />symbol, art &amp; story.</p><small>THE ANAZABETH FANTASY WORLD</small></div>
      </section>

      <section className="feature-section" id="featured-release">
        <div className="feature-image-wrap"><img src={guideImage} alt="An antique dark book in candlelight" /><span className="image-stamp">A FREE<br />STUDY GUIDE</span><span className="feature-image-note">A question held in the light.</span></div>
        <div className="feature-copy"><Eyebrow number="02 / FEATURED RESOURCE">Noir Academy · Free guide</Eyebrow><h2>7 Hidden Truths<br />About Women<br />in <em>Holy Bible.</em></h2><OrnateRule /><p className="lead">A restorative study inviting you to read the familiar passages with fresh eyes—and discover what may have been hidden in plain sight.</p><p>Thoughtful, searching, and grounded in the belief that truth restores rather than diminishes.</p><Link className="button button-gold" href="/noir-academy.html#free-guide">Discover the guide <ArrowUpRight size={16} /></Link><small className="availability-note">Free resource · Access details in the Academy</small></div>
      </section>

      <section className="world-section">
        <div className="world-head"><Eyebrow number="03 / ENTER THE WORLD">Two doors. One deeper story.</Eyebrow><h2>Choose your <em>passage.</em></h2></div>
        <div className="door-grid">
          <Link className="door-card door-books" href="/books.html"><div className="door-number">I</div><span className="door-kicker">FICTION · ESSAYS · GUIDES</span><h3>The Library<br />of <em>Possibility</em></h3><span className="door-bottom">Explore the shelves <ArrowUpRight size={16} /></span></Link>
          <Link className="door-card door-academy" href="/noir-academy.html"><div className="door-number">II</div><span className="door-kicker">STUDY · SCRIPTURE · TRUTH</span><h3>A quieter kind<br />of <em>revelation</em></h3><span className="door-bottom">Enter Noir Academy <ArrowUpRight size={16} /></span></Link>
        </div>
      </section>

      <section className="community-banner" id="community"><div className="community-symbol"><Sparkles size={22} /><span>LETTERS<br />FROM THE<br />DARK</span></div><div className="community-text"><Eyebrow number="04 / THE INNER CIRCLE">A note from the other side of the page</Eyebrow><h2>Stay close to the <em>unfolding.</em></h2><p>New work, reflective notes and first access to free resources—delivered when there is something worth saying.</p><CommunityForm /></div><div className="community-telegram"><span className="telegram-orbit">✳</span><small>FIND YOUR PEOPLE</small><Link href="/community.html">Join the community <ArrowUpRight size={15} /></Link></div></section>

      <section className="closing-quote"><BookOpen size={19} /><p>“What if the truth you were searching for<br />was waiting in the margins?”</p><span>— A QUESTION FOR THE CURIOUS</span></section>
    </main>
  </PageShell>;
}
