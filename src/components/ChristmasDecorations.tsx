"use client";

export function ChristmasStringLights() {
  const bulbs = [
    { cx: 24, cy: 20, color: "#F2CA50", glow: "rgba(242,202,80,0.9)", delay: "0s" },
    { cx: 68, cy: 32, color: "#FFF4D2", glow: "rgba(255,244,210,0.9)", delay: "0.4s" },
    { cx: 114, cy: 36, color: "#FF5E6C", glow: "rgba(255,94,108,0.85)", delay: "0.8s" },
    { cx: 162, cy: 28, color: "#34D399", glow: "rgba(52,211,153,0.8)", delay: "1.2s" },
    { cx: 210, cy: 18, color: "#F2CA50", glow: "rgba(242,202,80,0.9)", delay: "0.2s" },
    { cx: 258, cy: 28, color: "#FFF4D2", glow: "rgba(255,244,210,0.9)", delay: "0.9s" },
    { cx: 306, cy: 36, color: "#FF5E6C", glow: "rgba(255,94,108,0.85)", delay: "1.5s" },
    { cx: 352, cy: 32, color: "#34D399", glow: "rgba(52,211,153,0.8)", delay: "0.6s" },
    { cx: 396, cy: 20, color: "#F2CA50", glow: "rgba(242,202,80,0.9)", delay: "1.1s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 overflow-visible"
    >
      <svg
        viewBox="0 0 420 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Subtle evergreen pine branch silhouette along the wire */}
        <path
          d="M 0 10 Q 105 48 210 16 Q 315 48 420 10"
          stroke="rgba(212, 175, 55, 0.55)"
          strokeWidth="1.7"
          fill="none"
        />

        {bulbs.map((b, i) => (
          <g key={i}>
            <rect
              x={b.cx - 2.2}
              y={b.cy - 2}
              width="4.4"
              height="4.5"
              rx="1"
              fill="#B38F32"
            />
            <circle
              cx={b.cx}
              cy={b.cy + 7}
              r="11.5"
              fill={b.glow}
              className="animate-bulb-glow"
              style={{ animationDelay: b.delay }}
            />
            <ellipse
              cx={b.cx}
              cy={b.cy + 7}
              rx="4.2"
              ry="5.8"
              fill={b.color}
              className="animate-bulb-twinkle"
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HangingOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-1/2 z-30 flex w-full max-w-[480px] -translate-x-1/2 justify-between px-3"
    >
      {/* Left Hanging Baubles */}
      <div className="flex items-start gap-2">
        <svg
          width="36"
          height="112"
          viewBox="0 0 36 112"
          fill="none"
          className="animate-ornament-sway drop-shadow-[0_4px_12px_rgba(242,202,80,0.35)]"
        >
          <line x1="18" y1="0" x2="18" y2="68" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.65" />
          <rect x="14" y="65" width="8" height="6" rx="1.5" fill="#F2CA50" />
          <circle cx="18" cy="86" r="15" fill="url(#crimsonBauble)" stroke="#F2CA50" strokeWidth="1.2" />
          <path d="M9 84 Q18 92 27 84" stroke="#FFE088" strokeWidth="1.1" fill="none" strokeOpacity="0.75" />
          <circle cx="14" cy="81" r="2.2" fill="#FFF8F0" fillOpacity="0.55" />
          <defs>
            <radialGradient id="crimsonBauble" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="65%" stopColor="#881337" />
              <stop offset="100%" stopColor="#4C0519" />
            </radialGradient>
          </defs>
        </svg>

        <svg
          width="26"
          height="78"
          viewBox="0 0 26 78"
          fill="none"
          className="animate-ornament-sway-slow drop-shadow-[0_4px_10px_rgba(242,202,80,0.4)]"
        >
          <line x1="13" y1="0" x2="13" y2="44" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.55" />
          <path
            d="M13 44 L15.8 52 L24 54.5 L15.8 57 L13 65 L10.2 57 L2 54.5 L10.2 52 Z"
            fill="#F2CA50"
          />
        </svg>
      </div>

      {/* Right Hanging Baubles */}
      <div className="flex items-start gap-2">
        <svg
          width="26"
          height="84"
          viewBox="0 0 26 84"
          fill="none"
          className="animate-ornament-sway-slow drop-shadow-[0_4px_10px_rgba(242,202,80,0.4)]"
        >
          <line x1="13" y1="0" x2="13" y2="50" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.55" />
          <path
            d="M13 50 L15.8 58 L24 60.5 L15.8 63 L13 71 L10.2 63 L2 60.5 L10.2 58 Z"
            fill="#FFE088"
          />
        </svg>

        <svg
          width="36"
          height="118"
          viewBox="0 0 36 118"
          fill="none"
          className="animate-ornament-sway drop-shadow-[0_4px_12px_rgba(242,202,80,0.35)]"
        >
          <line x1="18" y1="0" x2="18" y2="74" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.65" />
          <rect x="14" y="71" width="8" height="6" rx="1.5" fill="#FFE088" />
          <circle cx="18" cy="92" r="15" fill="url(#goldBauble)" stroke="#FFE088" strokeWidth="1.2" />
          <path d="M9 90 Q18 98 27 90" stroke="#7F1D1D" strokeWidth="1.2" fill="none" strokeOpacity="0.5" />
          <circle cx="14" cy="87" r="2.2" fill="#FFF8F0" fillOpacity="0.65" />
          <defs>
            <radialGradient id="goldBauble" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFE088" />
              <stop offset="60%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#7C5A10" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export function HollyDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#D4AF37]/65" />
      <svg width="34" height="20" viewBox="0 0 34 20" fill="none">
        {/* Left holly leaf */}
        <path
          d="M15 10 C11 5, 5 5, 2 10 C5 15, 11 15, 15 10 Z"
          fill="#15803D"
          stroke="#4ADE80"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
        {/* Right holly leaf */}
        <path
          d="M19 10 C23 5, 29 5, 32 10 C29 15, 23 15, 19 10 Z"
          fill="#15803D"
          stroke="#4ADE80"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
        {/* Three crimson berries */}
        <circle cx="17" cy="9" r="2.4" fill="#EF4444" />
        <circle cx="15" cy="12" r="2.1" fill="#DC2626" />
        <circle cx="19" cy="12" r="2.1" fill="#F87171" />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#D4AF37]/65" />
    </div>
  );
}

export function FlyingReindeer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-14 sm:top-16 z-20 overflow-hidden h-28"
    >
      <div className="animate-reindeer-flight flex items-center gap-1 w-max">
        <div className="flex items-center gap-2 pr-1 opacity-80">
          <span className="h-1 w-1 rounded-full bg-[#FFE088] animate-ping" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F2CA50] opacity-70" />
          <span className="h-1 w-1 rounded-full bg-[#FFF4D2] opacity-85" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
        </div>

        <svg
          width="176"
          height="58"
          viewBox="0 0 176 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_12px_rgba(242,202,80,0.7)]"
        >
          <path
            d="M8 46 C18 48, 38 48, 48 44 C52 42, 54 38, 51 35"
            stroke="#F2CA50"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 41 L16 28 C18 24, 24 25, 26 29 L38 30 C43 30, 46 26, 48 23 L50 38 C44 41, 20 42, 12 41 Z"
            fill="#D4AF37"
            fillOpacity="0.92"
          />
          <rect x="20" y="21" width="9" height="8" rx="1.5" fill="#FFE088" />
          <rect x="30" y="23" width="7" height="6" rx="1.5" fill="#F2CA50" />

          <path
            d="M48 27 Q 74 34 102 25"
            stroke="#FFE088"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            strokeOpacity="0.8"
          />
          <path
            d="M49 30 Q 98 37 142 22"
            stroke="#FFE088"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />

          <g transform="translate(88, 12)">
            <path
              d="M6 21 C12 16, 22 15, 29 18 C32 19, 34 15, 36 11 C38 8, 42 8, 44 10 C42 12, 40 13, 38 15 C36 20, 32 23, 24 24 C17 25, 11 24, 6 21 Z"
              fill="#E9C349"
            />
            <path
              d="M11 22 L4 31 M16 23 L12 32 M27 22 L35 30 M30 20 L40 25"
              stroke="#E9C349"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M37 10 L35 3 M35 6 L32 4 M39 9 L41 2 M41 5 L44 3"
              stroke="#FFE088"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          <g transform="translate(126, 6)">
            <path
              d="M6 22 C13 16, 23 15, 31 18 C34 19, 36 15, 39 10 C41 7, 45 7, 47 10 C45 12, 43 13, 40 15 C38 20, 33 24, 25 25 C18 26, 11 25, 6 22 Z"
              fill="#F2CA50"
            />
            <path
              d="M11 23 L3 32 M17 24 L13 33 M28 23 L37 31 M32 21 L42 26"
              stroke="#F2CA50"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M39 9 L37 1 M37 5 L34 3 M41 8 L44 1 M43 4 L47 2"
              stroke="#FFF4D2"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="47.5" cy="10" r="2.3" fill="#FF4D5E" />
            <circle cx="47.5" cy="10" r="5.5" fill="#FF4D5E" fillOpacity="0.4" />
          </g>
        </svg>
      </div>
    </div>
  );
}
