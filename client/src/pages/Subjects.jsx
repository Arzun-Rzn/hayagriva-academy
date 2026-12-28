import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { CornerSparkDoodle, SubjectDoodle } from "../components/Doodles";
import { SUBJECTS } from "../data/academyData";
import "../styles/Subjects.css";

const DOODLE_MAP = {
  "arithmetic-maths": "maths",
  reasoning: "reasoning",
  english: "english",
  "general-awareness": "gs",
};

export default function Subjects() {
  const location = useLocation();
  const initialSubjectId = location.state?.subjectId || SUBJECTS[0].id;
  const focusedGsTopic = location.state?.gsTopic || null;

  const [activeId, setActiveId] = useState(initialSubjectId);
  const [topicFilter, setTopicFilter] = useState("");

  useEffect(() => {
    if (location.state?.subjectId) {
      setActiveId(location.state.subjectId);
    }
  }, [location.state?.subjectId]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((item) => item.id === activeId) || SUBJECTS[0],
    [activeId]
  );

  const filteredSections = useMemo(() => {
    const q = topicFilter.trim().toLowerCase();

    if (activeSubject.subSections) {
      return activeSubject.subSections
        .map((sub) => {
          if (!q) return sub;
          const nameMatch = sub.name.toLowerCase().includes(q);
          const matchingTopics = sub.topics.filter((t) =>
            t.toLowerCase().includes(q)
          );
          if (nameMatch) return sub;
          if (matchingTopics.length > 0) {
            return { ...sub, topics: matchingTopics };
          }
          return null;
        })
        .filter(Boolean);
    }

    const topics = activeSubject.topics || [];
    const matched = q
      ? topics.filter((t) => t.toLowerCase().includes(q))
      : topics;

    return matched.map((topic, index) => ({
      name: `Module ${index + 1}`,
      topics: [topic],
      singleTopic: true,
    }));
  }, [activeSubject, topicFilter]);

  return (
    <main className="subjects-page">
      <div className="subjects-page__header">
        <div>
          <span className="subjects-page__eyebrow">Syllabus Breakdown</span>
          <h1 className="subjects-page__title">Subjects &amp; core topics</h1>
          <CornerSparkDoodle />
          <p className="subjects-page__lead">
            Switch between Arithmetic &amp; Maths, Reasoning, English, and
            General Awareness (Geography, History, Polity, Science, Economy &amp;
            Miscellaneous).
          </p>
        </div>
        <SearchBar compact placeholder="Jump to any subject..." />
      </div>

      <div className="subjects-tabs" role="tablist" aria-label="Subjects">
        {SUBJECTS.map((subj) => (
          <button
            key={subj.id}
            type="button"
            role="tab"
            aria-selected={activeSubject.id === subj.id}
            className={`subject-tab ${
              activeSubject.id === subj.id ? "subject-tab--active" : ""
            }`}
            onClick={() => {
              setActiveId(subj.id);
              setTopicFilter("");
            }}
          >
            {subj.title}
          </button>
        ))}
      </div>

      <div className="subjects-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <SubjectDoodle kind={DOODLE_MAP[activeSubject.id]} />
          <p className="subjects-toolbar__summary">
            <strong>{activeSubject.title}:</strong> {activeSubject.summary}
          </p>
        </div>

        <input
          type="search"
          className="subjects-toolbar__input"
          value={topicFilter}
          placeholder="Filter topics (e.g. Polity, Ratio)..."
          aria-label="Filter topics within selected subject"
          onChange={(e) => setTopicFilter(e.target.value)}
        />
      </div>

      {filteredSections.length > 0 ? (
        <div className="topics-grid">
          {filteredSections.map((section) => {
            const isHighlighted =
              focusedGsTopic &&
              section.name.toLowerCase() === focusedGsTopic.toLowerCase();

            return (
              <article
                key={section.name}
                className={`topic-card ${
                  isHighlighted ? "topic-card--highlight" : ""
                }`}
              >
                <span className="topic-card__badge">{activeSubject.badge}</span>
                <h2 className="topic-card__title">
                  {section.singleTopic ? section.topics[0] : section.name}
                </h2>
                {!section.singleTopic && (
                  <ul className="topic-card__list">
                    {section.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="subjects-empty">
          No topics match &ldquo;{topicFilter.trim()}&rdquo; in{" "}
          {activeSubject.title}.
        </div>
      )}
    </main>
  );
}