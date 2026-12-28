import { useState } from "react";
import { CornerSparkDoodle } from "../components/Doodles";
import { ACADEMY_INFO } from "../data/academyData";
import "../styles/Contact.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  exam: "SSC CGL / CHSL",
  subjectFocus: "All Subjects",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email, and enquiry message.",
      });
      return;
    }

    setStatus({
      type: "success",
      text: `Enquiry noted for ${form.exam}. Our desk (${ACADEMY_INFO.email}) can follow up with syllabus notes.`,
    });
    setForm(INITIAL_FORM);
  };

  return (
    <main className="contact-page">
      <div className="contact-page__header">
        <span className="contact-page__eyebrow">About &amp; Admissions</span>
        <h1 className="contact-page__title">Connect with {ACADEMY_INFO.name}</h1>
        <CornerSparkDoodle />
        <p className="contact-page__lead">
          {ACADEMY_INFO.tagline}. Ask about exam overlap, subject guidance, or
          official YouTube revision schedules.
        </p>
      </div>

      <div className="contact-grid">
        <aside className="contact-info-card">
          <h2 className="contact-info-card__title">Academic Desk</h2>

          <p className="contact-info-card__row">
            <strong>Email</strong>
            <a
              href={`mailto:${ACADEMY_INFO.email}`}
              className="contact-info-card__link"
            >
              {ACADEMY_INFO.email}
            </a>
          </p>

          <p className="contact-info-card__row">
            <strong>Phone</strong>
            <a
              href={`tel:${ACADEMY_INFO.phone.replace(/\s+/g, "")}`}
              className="contact-info-card__link"
            >
              {ACADEMY_INFO.phone}
            </a>
          </p>

          <p className="contact-info-card__row">
            <strong>YouTube Channel</strong>
            <a
              href={ACADEMY_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card__link"
            >
              {ACADEMY_INFO.youtubeHandle}
            </a>
          </p>

          <p className="contact-info-card__row">
            <strong>Campus Address</strong>
            {ACADEMY_INFO.address}
          </p>

          <p className="contact-info-card__row">
            <strong>Timings</strong>
            {ACADEMY_INFO.hours}
          </p>
        </aside>

        <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
          <div className="contact-form__grid">
            <div className="contact-field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Divya Sharma"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="contact-form__grid">
            <div className="contact-field">
              <label htmlFor="exam">Target Exam</label>
              <select
                id="exam"
                name="exam"
                value={form.exam}
                onChange={handleChange}
              >
                <option value="SSC CGL / CHSL">SSC CGL / CHSL</option>
                <option value="UPSC CSE">UPSC CSE</option>
                <option value="RRB NTPC / ALP">RRB NTPC / ALP</option>
                <option value="IBPS / SBI Bank">IBPS / SBI Bank</option>
                <option value="FCI Manager / Asst">FCI Manager / Asst</option>
                <option value="State PSC / Allied">State PSC / Allied</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="subjectFocus">Subject Focus</label>
              <select
                id="subjectFocus"
                name="subjectFocus"
                value={form.subjectFocus}
                onChange={handleChange}
              >
                <option value="All Subjects">All Subjects</option>
                <option value="Arithmetic & Maths">Arithmetic &amp; Maths</option>
                <option value="Reasoning">Reasoning</option>
                <option value="English">English</option>
                <option value="General Awareness (GS)">
                  General Awareness (GS)
                </option>
              </select>
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Share your current preparation stage or questions..."
            />
          </div>

          <button type="submit" className="contact-submit">
            Send Enquiry
          </button>

          {status && (
            <div
              role="status"
              className={`contact-status contact-status--${status.type}`}
            >
              {status.text}
            </div>
          )}
        </form>
      </div>
    </main>
  );
}