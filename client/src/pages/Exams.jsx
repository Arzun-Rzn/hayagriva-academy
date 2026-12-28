import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { CornerSparkDoodle } from "../components/Doodles";
import { TARGET_EXAMS } from "../data/academyData";
import "../styles/Exams.css";

export default function Exams() {
  const location = useLocation();
  const focusedId = location.state?.focusExam || null;
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(TARGET_EXAMS.map((exam) => exam.category.trim()))
    );
    return ["All", ...unique];
  }, []);

  useEffect(() => {
    if (focusedId) {
      setSelectedCategory("All");
    }
  }, [focusedId]);

  const visibleExams = useMemo(() => {
    if (selectedCategory === "All") return TARGET_EXAMS;
    return TARGET_EXAMS.filter(
      (exam) => exam.category.trim() === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <main className="exams-page">
      <div className="exams-page__header">
        <div>
          <span className="exams-page__eyebrow">Exam Directory</span>
          <h1 className="exams-page__title">Competitive exams we cover</h1>
          <CornerSparkDoodle />
          <p className="exams-page__lead">
            Compare eligibility levels, core focus areas, and shared syllabus
            tracks across SSC, UPSC, RRB, Banking, FCI, and allied tests.
          </p>
        </div>
        <SearchBar compact placeholder="Filter by exam or topic..." />
      </div>

      <div className="exams-filters" role="group" aria-label="Filter exams by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-pill ${
              selectedCategory === category ? "filter-pill--active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="exams-grid">
        {visibleExams.map((exam) => {
          const isFocused = focusedId === exam.id;
          return (
            <article
              key={exam.id}
              className={`exam-card ${isFocused ? "exam-card--focused" : ""}`}
            >
              <div className="exam-card__top">
                <span className="exam-card__code">{exam.code}</span>
                <span className="exam-card__level">{exam.level}</span>
              </div>

              <h2 className="exam-card__title">{exam.name}</h2>
              <p className="exam-card__summary">{exam.summary}</p>
              <p className="exam-card__focus">
                <strong>Key focus:</strong> {exam.focus}
              </p>

              <div className="exam-card__actions">
                <Link to="/subjects" className="exam-card__link">
                  Inspect shared syllabus →
                </Link>
                <Link to="/contact" className="exam-card__link">
                  Ask batch details
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}