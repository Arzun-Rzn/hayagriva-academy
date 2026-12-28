import { Link } from "react-router-dom";
import { ACADEMY_INFO } from "../data/academyData";
import "../styles/Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <h2 className="footer__brand-title">{ACADEMY_INFO.name}</h2>
          <p className="footer__desc">{ACADEMY_INFO.tagline}</p>
          <a
            href={ACADEMY_INFO.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="footer__yt-btn"
          >
            <span aria-hidden="true">▶</span>
            {ACADEMY_INFO.youtubeHandle}
          </a>
        </div>

        <div>
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            <li>
              <Link to="/" className="footer__link">Home</Link>
            </li>
            <li>
              <Link to="/exams" className="footer__link">Target Exams</Link>
            </li>
            <li>
              <Link to="/subjects" className="footer__link">Subjects & Syllabus</Link>
            </li>
            <li>
              <Link to="/resources" className="footer__link">YouTube & Resources</Link>
            </li>
            <li>
              <Link to="/contact" className="footer__link">About & Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Exams Covered</h3>
          <ul className="footer__list">
            <li>
              <Link to="/exams" state={{ focusExam: "ssc" }} className="footer__link">SSC CGL / CHSL</Link>
            </li>
            <li>
              <Link to="/exams" state={{ focusExam: "upsc" }} className="footer__link">UPSC Prelims & CSAT</Link>
            </li>
            <li>
              <Link to="/exams" state={{ focusExam: "rrb" }} className="footer__link">RRB NTPC / ALP</Link>
            </li>
            <li>
              <Link to="/exams" state={{ focusExam: "bank" }} className="footer__link">IBPS & SBI Banking</Link>
            </li>
            <li>
              <Link to="/exams" state={{ focusExam: "fci" }} className="footer__link">FCI & Allied Exams</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Contact Desk</h3>
          <p className="footer__contact-item">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${ACADEMY_INFO.email}`} className="footer__link">
              {ACADEMY_INFO.email}
            </a>
          </p>
          <p className="footer__contact-item">
            <strong>Phone:</strong>{" "}
            <a href={`tel:${ACADEMY_INFO.phone.replace(/\s+/g, "")}`} className="footer__link">
              {ACADEMY_INFO.phone}
            </a>
          </p>
          <p className="footer__contact-item">
            <strong>Address:</strong> {ACADEMY_INFO.address}
          </p>
          <p className="footer__contact-item">
            <strong>Hours:</strong> {ACADEMY_INFO.hours}
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {year} {ACADEMY_INFO.name}. All rights reserved.</span>
        <span>Built with React & pure CSS</span>
      </div>
    </footer>
  );
}