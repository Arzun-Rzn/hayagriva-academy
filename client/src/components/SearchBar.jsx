import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SUBJECTS, TARGET_EXAMS, YOUTUBE_PLAYLISTS } from "../data/academyData";
import "../styles/SearchBar.css";

export default function SearchBar({
  compact = false,
  placeholder = "Search SSC, Polity, Syllogism, FCI...",
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const entries = useMemo(() => {
    const list = [];

    TARGET_EXAMS.forEach((exam) => {
      list.push({
        id: `exam-${exam.id}`,
        title: `${exam.code} — ${exam.name}`,
        tag: `Exam · ${exam.category}`,
        haystack: `${exam.code} ${exam.name} ${exam.category} ${exam.focus}`.toLowerCase(),
        to: "/exams",
        state: { focusExam: exam.id },
      });
    });

    SUBJECTS.forEach((subj) => {
      list.push({
        id: `subj-${subj.id}`,
        title: subj.title,
        tag: `Subject · ${subj.badge}`,
        haystack: `${subj.title} ${subj.badge} ${subj.summary} ${(subj.topics || []).join(" ")}`.toLowerCase(),
        to: "/subjects",
        state: { subjectId: subj.id },
      });

      if (subj.subSections) {
        subj.subSections.forEach((sub) => {
          list.push({
            id: `gs-${sub.name}`,
            title: `${sub.name} (GS)`,
            tag: "General Awareness Topic",
            haystack: `${sub.name} ${sub.topics.join(" ")}`.toLowerCase(),
            to: "/subjects",
            state: { subjectId: "general-awareness", gsTopic: sub.name },
          });
        });
      }
    });

    YOUTUBE_PLAYLISTS.forEach((pl) => {
      list.push({
        id: pl.id,
        title: pl.title,
        tag: `YouTube · ${pl.examTag}`,
        haystack: `${pl.title} ${pl.examTag} ${pl.note}`.toLowerCase(),
        to: "/resources",
        state: { playlistId: pl.id },
      });
    });

    return list;
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return entries.filter((item) => item.haystack.includes(q)).slice(0, 7);
  }, [entries, query]);

  const handleSelect = (item) => {
    setQuery("");
    setOpen(false);
    navigate(item.to, { state: item.state });
  };

  return (
    <div className={`search-bar ${compact ? "search-bar--compact" : ""}`}>
      <div className="search-bar__box">
        <span className="search-bar__icon" aria-hidden="true">
          ⌕
        </span>
        <input
          type="search"
          className="search-bar__input"
          value={query}
          placeholder={placeholder}
          aria-label="Search exams, subjects, and syllabus topics"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 160)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
        {query && (
          <button
            type="button"
            className="search-bar__clear"
            aria-label="Clear search"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
          >
            ×
          </button>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="search-bar__dropdown" role="listbox">
          {matches.length > 0 ? (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                className="search-bar__item"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(item)}
              >
                <span className="search-bar__title">{item.title}</span>
                <span className="search-bar__meta">{item.tag}</span>
              </button>
            ))
          ) : (
            <div className="search-bar__empty">
              No matching exam or topic for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}