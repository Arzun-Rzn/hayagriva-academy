import "../styles/Doodles.css";

export function HeroStudyDoodle() {
  return (
    <svg
      className="doodle-svg doodle-float"
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial study doodle with open books, compass arc, and exam symbols"
    >
      <circle
        className="doodle-orbit"
        cx="215"
        cy="172"
        r="134"
        stroke="#f59e0b"
        strokeWidth="2"
      />
      <circle cx="215" cy="172" r="108" fill="#fef3c7" fillOpacity="0.45" />

      {/* Open notebook base */}
      <path
        d="M84 226C126 206 174 210 212 232C250 210 298 206 340 226V282C298 264 250 268 212 290C174 268 126 264 84 282V226Z"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <line x1="212" y1="232" x2="212" y2="290" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="112" y1="242" x2="184" y2="248" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="112" y1="258" x2="174" y2="263" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="240" y1="248" x2="312" y2="242" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="248" y1="263" x2="306" y2="258" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Lightbulb idea doodle */}
      <g className="doodle-float-delayed">
        <path
          d="M212 66C187 66 168 85 168 110C168 126 177 139 189 147C193 150 195 155 195 160H229C229 155 231 150 235 147C247 139 256 126 256 110C256 85 237 66 212 66Z"
          fill="#fde68a"
          stroke="#0f172a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="197" y="166" width="30" height="12" rx="4" fill="#172554" stroke="#0f172a" strokeWidth="2.5" />
        <path d="M212 36V50M146 72L157 82M278 72L267 82" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Maths & logic margin doodles */}
      <text x="86" y="138" fill="#172554" fontSize="34" fontWeight="700" fontFamily="Georgia, serif">
        π
      </text>
      <circle cx="318" cy="126" r="22" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
      <path d="M308 126H328M318 116V136" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />

      {/* Pencil accent */}
      <g transform="translate(310 218) rotate(32)">
        <rect x="0" y="0" width="14" height="66" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
        <path d="M0 66L7 82L14 66H0Z" fill="#fde68a" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function SubjectDoodle({ kind = "maths" }) {
  return (
    <span className="doodle-badge" aria-hidden="true">
      {kind === "maths" && (
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M7 28L18 8L29 28H7Z" stroke="#172554" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M13 22H23" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
      {kind === "reasoning" && (
        <svg viewBox="0 0 36 36" fill="none">
          <circle cx="15" cy="18" r="7" stroke="#0f766e" strokeWidth="2.4" />
          <circle cx="25" cy="12" r="4" stroke="#d97706" strokeWidth="2.2" />
          <path d="M15 15V21M12 18H18" stroke="#172554" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {kind === "english" && (
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M8 9H28V27H8V9Z" stroke="#172554" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M13 15H23M13 21H20" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
      {kind === "gs" && (
        <svg viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="10" stroke="#0f766e" strokeWidth="2.4" />
          <ellipse cx="18" cy="18" rx="4.5" ry="10" stroke="#172554" strokeWidth="2" />
          <path d="M8 18H28" stroke="#d97706" strokeWidth="2" />
        </svg>
      )}
    </span>
  );
}

export function CornerSparkDoodle() {
  return (
    <svg
      width="76"
      height="20"
      viewBox="0 0 76 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 12C14 4 24 18 38 10C52 2 62 16 74 8"
        stroke="#d97706"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}