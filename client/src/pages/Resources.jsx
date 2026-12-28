import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CornerSparkDoodle } from "../components/Doodles";
import { ACADEMY_INFO, YOUTUBE_PLAYLISTS } from "../data/academyData";
import "../styles/Resources.css";

const STARTER_ROUTINES = [
  { id: "r1", text: "Solve 20 Arithmetic & DI questions with timer" },
  { id: "r2", text: "Practice 2 Reasoning sets (syllogism or seating)" },
  { id: "r3", text: "Read 1 editorial + revise 15 grammar/vocab rules" },
  { id: "r4", text: "Revise 1 GS block (Polity, Geography, History, or Science)" },
];

export default function Resources() {
  const location = useLocation();
  const focusedPlaylistId = location.state?.playlistId || null;
  const [checkedIds, setCheckedIds] = useState({});

  const toggleItem = (id) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="resources-page">
      <section className="resources-hero">
        <div>
          <span className="resources-hero__eyebrow">Official Video Hub</span>
          <h1 className="resources-hero__title">
            YouTube classes &amp; revision tracks
          </h1>
          <p className="resources-hero__text">
            Follow {ACADEMY_INFO.youtubeHandle} for concept marathons,
            previous-year breakdowns, and static GS tables before mock tests.
          </p>
        </div>

        <a
          href={ACADEMY_INFO.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="resources-yt-cta"
        >
          <span aria-hidden="true">▶</span>
          Open {ACADEMY_INFO.youtubeHandle}
        </a>
      </section>

      <h2 className="resources-section-title">Curated playlists</h2>
      <CornerSparkDoodle />

      <div className="playlist-grid">
        {YOUTUBE_PLAYLISTS.map((pl) => {
          const isFocused = focusedPlaylistId === pl.id;
          return (
            <article
              key={pl.id}
              className={`playlist-card ${
                isFocused ? "playlist-card--focused" : ""
              }`}
            >
              <div className="playlist-card__meta">
                <span>{pl.examTag}</span>
                <span>{pl.duration}</span>
              </div>
              <h3 className="playlist-card__title">{pl.title}</h3>
              <p className="playlist-card__note">{pl.note}</p>
              <a
                href={pl.url}
                target="_blank"
                rel="noreferrer"
                className="playlist-card__link"
              >
                Go to channel playlist ↗
              </a>
            </article>
          );
        })}
      </div>

      <section className="checklist-panel" aria-label="Daily study checklist">
        <h2 className="resources-section-title" style={{ marginBottom: 4 }}>
          Daily revision checklist
        </h2>
        <p className="playlist-card__note">
          Tick off your four-subject loop as you go.
        </p>

        <ul className="checklist-panel__list">
          {STARTER_ROUTINES.map((item) => {
            const done = Boolean(checkedIds[item.id]);
            return (
              <li
                key={item.id}
                className={`checklist-panel__item ${
                  done ? "checklist-panel__item--done" : ""
                }`}
                onClick={() => toggleItem(item.id)}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => {}}
                  aria-label={item.text}
                />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}