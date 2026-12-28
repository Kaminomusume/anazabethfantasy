import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Feather,
  Hourglass,
  LibraryBig,
  MoonStar,
} from "lucide-react";
import { Link } from "wouter";
import { Eyebrow, OrnateRule, PageShell, Seal } from "../components/Brand";

const studyImage = "/images/image-3.webp";
const guideImage = "/images/image-2.webp";

function WaitlistForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="waitlist-form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label className="sr-only" htmlFor="academy-email">
        Email address
      </label>
      <input
        id="academy-email"
        type="email"
        placeholder="Your email address"
        required
      />
      <button className="button button-gold" type="submit">
        Join the waitlist <ArrowRight size={15} />
      </button>
      {sent && (
        <p className="form-note">
          You’re on the preview list. Connect an email service to save sign-ups.
        </p>
      )}
    </form>
  );
}

export default function NoirAcademy() {
  return (
    <PageShell academy>
      <main className="academy-page">
        <section className="academy-hero">
          <div className="academy-hero-copy">
            <div className="academy-seal">
              <Seal academy />
              <span>
                NOIR
                <br />
                ACADEMY
              </span>
            </div>
            <Eyebrow number="ANAZABETH FANTASY · A PLACE TO STUDY">
              Courses · scripture · restorative truth
            </Eyebrow>
            <h1>
              Look closer.
              <br />
              <em>Learn freely.</em>
            </h1>
            <p>
              Noir Academy is a space for critical thought, careful study and
              the kind of truth that restores what has been diminished.
            </p>
            <a className="button button-academy" href="#free-guide">
              Begin with the free guide <ArrowRight size={15} />
            </a>
            <div className="academy-markers">
              <span>
                <MoonStar size={15} /> STUDY IN THE QUIET
              </span>
              <span>
                <Feather size={15} /> QUESTION WITH CARE
              </span>
            </div>
          </div>
          <div
            className="academy-hero-image"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(8,7,10,.15), rgba(8,7,10,.04)), url(${studyImage})`,
            }}
          >
            <span className="photo-caption">
              A ROOM FOR THE QUESTIONS THAT MATTER.
            </span>
          </div>
        </section>

        <section className="academy-manifesto section">
          <Eyebrow number="01 / THE METHOD">
            No easy answers. No smaller questions.
          </Eyebrow>
          <div className="manifesto-layout">
            <h2>
              Truth does not
              <br />
              fear a <em>closer look.</em>
            </h2>
            <div>
              <p className="lead">Here, study is an act of attention.</p>
              <p>
                We bring curiosity to familiar passages, make room for context,
                and ask who was heard, who was overlooked, and what restoration
                could look like now. This is an invitation to think deeply—not
                to think alike.
              </p>
              <OrnateRule academy />
              <small>
                CRITICAL THOUGHT&nbsp; · &nbsp;SCRIPTURE&nbsp; ·
                &nbsp;RESTORATIVE TRUTH
              </small>
            </div>
          </div>
        </section>

        <section className="guide-feature" id="free-guide">
          <div className="guide-art">
            <img
              src={guideImage}
              alt="Antique book and candle as a symbol of thoughtful study"
            />
            <div className="guide-art-seal">
              <Seal academy />
              <span>
                A FREE
                <br />
                NOIR STUDY
              </span>
            </div>
          </div>
          <div className="guide-details">
            <Eyebrow number="02 / START HERE">
              Free revealing study guide
            </Eyebrow>
            <h2>
              7 Hidden Truths
              <br />
              About Women in
              <br />
              <em>Holy Bible.</em>
            </h2>
            <p className="lead">
              What if the words you were taught to fear were never meant to
              diminish you?
            </p>
            <p>
              A careful invitation to revisit seven questions about women in
              scripture—through a restorative lens, with room for reflection and
              further study.
            </p>
            <div className="guide-includes">
              <span>
                <i>01</i> A guided path through seven questions
              </span>
              <span>
                <i>02</i> Reflection prompts for your own study
              </span>
              <span>
                <i>03</i> An invitation to read the context closely
              </span>
            </div>
            <a
              className="button button-gold"
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
            >
              Request the free PDF <ArrowUpRight size={15} />
            </a>
            <small className="availability-note">
              Telegram destination is a placeholder; add your official channel
              link.
            </small>
          </div>
        </section>

        <section className="courses-section section">
          <div className="section-heading-row">
            <div>
              <Eyebrow number="03 / THE CURRICULUM">
                The next lesson is still being written
              </Eyebrow>
              <h2>
                Courses &amp; <em>workshops.</em>
              </h2>
            </div>
            <p className="section-intro">
              No enrollment is open yet. Leave an email to register interest and
              hear when the first class is ready.
            </p>
          </div>
          <div className="course-card">
            <div className="course-card-icon">
              <LibraryBig size={27} />
              <span>01</span>
            </div>
            <div className="course-card-info">
              <span className="course-status">
                <Hourglass size={13} /> COMING SOON
              </span>
              <h3>Reading Between the Lines</h3>
              <p>
                A guided practice in context, voice and the stories that shape
                how we read. Course outline in development.
              </p>
              <div className="course-tags">
                <span>GUIDED STUDY</span>
                <span>CRITICAL READING</span>
                <span>REFLECTION</span>
              </div>
            </div>
            <div className="course-card-aside">
              <span>FIRST CIRCLE</span>
              <b>WAITLIST</b>
              <a href="#waitlist">
                Be first to know <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="academy-waitlist" id="waitlist">
            <div>
              <span className="waitlist-spark">✧</span>
              <h3>When the doors open, you’ll know.</h3>
              <p>A quiet note when lessons are ready.</p>
            </div>
            <WaitlistForm />
          </div>
        </section>

        <section className="study-aesthetic">
          <div
            className="study-image"
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(8,7,10,.85), rgba(8,7,10,.15)), url(${studyImage})`,
            }}
          >
            <span>THE STUDY, AT NIGHT</span>
          </div>
          <div className="study-copy">
            <Eyebrow number="04 / STUDY AESTHETIC">
              A ritual of attention
            </Eyebrow>
            <h2>
              Make room for
              <br />
              <em>the page.</em>
            </h2>
            <p>
              Soft light. A good notebook. A thought given enough time to become
              honest.
            </p>
            <div className="study-objects">
              <span>
                <BookOpen size={18} /> THE OPEN BOOK
              </span>
              <span>
                <Feather size={18} /> THE MARGIN NOTE
              </span>
              <span>
                <MoonStar size={18} /> THE LATE HOUR
              </span>
            </div>
            <Link className="text-link" href="/books.html">
              Explore the library <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
