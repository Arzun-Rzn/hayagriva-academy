import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import {
  CornerSparkDoodle,
  HeroStudyDoodle,
  SubjectDoodle,
} from "../components/Doodles";
import {
  ACADEMY_INFO,
  PILLARS,
  SUBJECTS,
  TARGET_EXAMS,
  TESTIMONIALS,
  YOUTUBE_PLAYLISTS,
} from "../data/academyData";
import "../styles/Home.css";

const SUBJECT_DOODLE_MAP = {
  "arithmetic-maths": "maths",
  reasoning: "reasoning",
  english: "english",
  "general-awareness": "gs",
};

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div>
          <span className="hero__pill">SSC · UPSC · RRB · Bank · FCI</span>
          <h1 className="hero__title">
            Clear fundamentals for{" "}
            <span className="hero__highlight">India&apos;s toughest</span>{" "}
            competitive exams.
          </h1>
          <p className="hero__lead">
            Master Arithmetic &amp; Maths, Reasoning, English, and General
            Awareness under one structured roof at {ACADEMY_INFO.name}.
          </p>

          <div className="hero__search">
            <SearchBar placeholder="Search an exam, subject, or GS topic (e.g. Polity)..." />
          </div>

          <div className="hero__actions">
            <Link to="/subjects" className="btn btn--primary">
              Explore Syllabus
            </Link>
            <Link to="/exams" className="btn btn--secondary">
              View All Exams
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <HeroStudyDoodle />
        </div>
      </section>

      {/* Section 2: Target Exams */}
      <section className="section--tint">
        <div className="section__inner">
          <div className="section__header">
            <span className="section__eyebrow">Target Exams</span>
            <h2 className="section__title">One preparation base, multiple exams</h2>
            <CornerSparkDoodle />
            <p className="section__subtitle">
              Structured guidance across central, railway, banking, PSU, and
              state-level examinations with overlapping syllabi.
            </p>
          </div>

          <div className="grid grid--3">
            {TARGET_EXAMS.map((exam) => (
              <article key={exam.id} className="card">
                <span className="card__tag">{exam.code}</span>
                <h3 className="card__title">{exam.name}</h3>
                <p className="card__text">{exam.summary}</p>
                <Link
                  to="/exams"
                  state={{ focusExam: exam.id }}
                  className="card__link"
                >
                  View focus areas →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Core Subjects */}
      <section className="section">
        <div className="section__header">
          <span className="section__eyebrow">Core Subjects</span>
          <h2 className="section__title">Four pillars of exam scoring</h2>
          <CornerSparkDoodle />
        </div>

        <div className="grid grid--4">
          {SUBJECTS.map((subj) => (
            <article key={subj.id} className="card">
              <SubjectDoodle kind={SUBJECT_DOODLE_MAP[subj.id]} />
              <h3 className="card__title">{subj.title}</h3>
              <p className="card__text">{subj.summary}</p>
              <Link
                to="/subjects"
                state={{ subjectId: subj.id }}
                className="card__link"
              >
                Open topics →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: Why Hayagriva Academy */}
      <section className="section--tint">
        <div className="section__inner">
          <div className="section__header">
            <span className="section__eyebrow">Approach</span>
            <h2 className="section__title">Built for steady daily revision</h2>
          </div>

          <div className="grid grid--2">
            {PILLARS.map((item) => (
              <div key={item.title} className="pillar-card">
                <h3 className="pillar-card__title">{item.title}</h3>
                <p className="pillar-card__text">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: YouTube Revision Tracks */}
      <section className="section">
        <div className="section__header">
          <span className="section__eyebrow">Free Video Tracks</span>
          <h2 className="section__title">Learn on our YouTube channel</h2>
          <p className="section__subtitle">
            Structured playlists on {ACADEMY_INFO.youtubeHandle} for quick
            concept revision and previous-year questions.
          </p>
        </div>

        <div className="grid grid--2">
          {YOUTUBE_PLAYLISTS.slice(0, 4).map((pl) => (
            <article key={pl.id} className="card">
              <span className="card__tag">{pl.examTag}</span>
              <h3 className="card__title">{pl.title}</h3>
              <p className="card__text">
                {pl.duration} · {pl.note}
              </p>
              <a
                href={pl.url}
                target="_blank"
                rel="noreferrer"
                className="card__link"
              >
                Watch playlist ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: Student Feedback */}
      <section className="section--tint">
        <div className="section__inner">
          <div className="section__header">
            <span className="section__eyebrow">Aspirants Speak</span>
            <h2 className="section__title">Feedback from our learners</h2>
          </div>

          <div className="grid grid--3">
            {TESTIMONIALS.map((item) => (
              <figure key={item.name} className="quote-card" style={{ margin: 0 }}>
                <blockquote className="quote-card__text">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <div className="quote-card__author">{item.name}</div>
                  <div className="quote-card__exam">{item.exam}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: CTA Banner */}
      <section className="cta-banner">
        <div className="cta-banner__box">
          <div>
            <h2 className="cta-banner__title">
              Ready to map your exam syllabus?
            </h2>
            <p className="cta-banner__text">
              Reach out to our academic desk for batch timings, subject roadmaps,
              or free starter notes.
            </p>
          </div>
          <Link to="/contact" className="btn btn--saffron">
            Talk to Us →
          </Link>
        </div>
      </section>
    </div>
  );
}