import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import hayagrivaLogo from "../assets/hayagriva.png";
import "../styles/Navbar.css";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/exams", label: "Exams" },
  { to: "/subjects", label: "Subjects" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          <img
            src={hayagrivaLogo}
            alt="Hayagriva Academy emblem"
            className="navbar__logo-img"
          />
          <span className="navbar__brand-text">
            <span className="navbar__name">Hayagriva Academy</span>
            <span className="navbar__sub">For Competitive Exams</span>
          </span>
        </Link>

        <nav
          className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `navbar__link ${isActive ? "navbar__link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__search-wrap">
            <SearchBar compact placeholder="Search exams or GS..." />
          </div>
          <Link to="/contact" className="navbar__cta">
            Enquire
          </Link>
          <button
            type="button"
            className="navbar__toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}