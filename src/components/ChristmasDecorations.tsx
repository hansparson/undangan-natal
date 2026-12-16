"use client";

export function ChristmasStringLights({
  belowHeader = false,
}: {
  belowHeader?: boolean;
}) {
  const bulbs = [
    { cx: 28, cy: 14, color: "#FFE088", delay: "0s" },
    { cx: 74, cy: 22, color: "#FFF8E7", delay: "0.5s" },
    { cx: 122, cy: 25, color: "#FF6B7A", delay: "1.0s" },
    { cx: 168, cy: 19, color: "#FFE088", delay: "0.3s" },
    { cx: 210, cy: 12, color: "#FFF8E7", delay: "0.8s" },
    { cx: 252, cy: 19, color: "#4ADE80", delay: "1.3s" },
    { cx: 298, cy: 25, color: "#FFE088", delay: "0.6s" },
    { cx: 346, cy: 22, color: "#FF6B7A", delay: "1.1s" },
    { cx: 392, cy: 14, color: "#FFF8E7", delay: "0.2s" },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-1/2 z-30 w-full max-w-[460px] -translate-x-1/2 overflow-visible transition-all duration-500 ${
        belowHeader ? "top-[58px]" : "top-0"
      }`}
    >
      <svg
        viewBox="0 0 420 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          <filter id="fairyGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Delicate double golden garland wire */}
        <path
          d="M 0 4 Q 105 34 210 10 Q 315 34 420 4"
          stroke="rgba(212, 175, 55, 0.52)"
          strokeWidth="1.2"
          fill="none"
        />

        {bulbs.map((b, i) => (
          <g key={i} filter="url(#fairyGlow)">
            {/* Tiny gold socket */}
            <rect
              x={b.cx - 1.6}
              y={b.cy - 1.5}
              width="3.2"
              height="3.2"
              rx="0.8"
              fill="#C7A03C"
            />
            {/* Soft warm halo */}
            <circle
              cx={b.cx}
              cy={b.cy + 5}
              r="7.5"
              fill={b.color}
              fillOpacity="0.32"
              className="animate-bulb-glow"
              style={{ animationDelay: b.delay }}
            />
            {/* Delicate teardrop fairy bulb */}
            <ellipse
              cx={b.cx}
              cy={b.cy + 5}
              rx="2.9"
              ry="4.2"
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

export function HangingOrnaments({
  belowHeader = false,
}: {
  belowHeader?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-1/2 z-20 flex w-full max-w-[460px] -translate-x-1/2 justify-between px-3 transition-all duration-500 ${
        belowHeader ? "top-[58px]" : "top-0"
      }`}
    >
      {/* Left Hanging Ornaments */}
      <div className="flex items-start gap-1.5">
        <svg
          width="30"
          height="92"
          viewBox="0 0 36 112"
          fill="none"
          className="animate-ornament-sway drop-shadow-[0_4px_12px_rgba(242,202,80,0.3)]"
        >
          <line x1="18" y1="0" x2="18" y2="66" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.6" />
          <rect x="14.5" y="63" width="7" height="5.5" rx="1.2" fill="#F2CA50" />
          <circle cx="18" cy="83" r="13.5" fill="url(#crimsonBauble)" stroke="#F2CA50" strokeWidth="1.1" />
          <path d="M10 81 Q18 89 26 81" stroke="#FFE088" strokeWidth="1" fill="none" strokeOpacity="0.7" />
          <circle cx="14" cy="78" r="2" fill="#FFF8F0" fillOpacity="0.6" />
          <defs>
            <radialGradient id="crimsonBauble" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="65%" stopColor="#881337" />
              <stop offset="100%" stopColor="#4C0519" />
            </radialGradient>
          </defs>
        </svg>

        <svg
          width="20"
          height="62"
          viewBox="0 0 26 78"
          fill="none"
          className="animate-ornament-sway-slow drop-shadow-[0_2px_8px_rgba(242,202,80,0.45)]"
        >
          <line x1="13" y1="0" x2="13" y2="42" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.5" />
          <path
            d="M13 42 L15.5 50 L23 52.5 L15.5 55 L13 63 L10.5 55 L3 52.5 L10.5 50 Z"
            fill="#F2CA50"
          />
        </svg>
      </div>

      {/* Right Hanging Ornaments */}
      <div className="flex items-start gap-1.5">
        <svg
          width="20"
          height="66"
          viewBox="0 0 26 84"
          fill="none"
          className="animate-ornament-sway-slow drop-shadow-[0_2px_8px_rgba(242,202,80,0.45)]"
        >
          <line x1="13" y1="0" x2="13" y2="48" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.5" />
          <path
            d="M13 48 L15.5 56 L23 58.5 L15.5 61 L13 69 L10.5 61 L3 58.5 L10.5 56 Z"
            fill="#FFE088"
          />
        </svg>

        <svg
          width="30"
          height="96"
          viewBox="0 0 36 118"
          fill="none"
          className="animate-ornament-sway drop-shadow-[0_4px_12px_rgba(242,202,80,0.3)]"
        >
          <line x1="18" y1="0" x2="18" y2="70" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.6" />
          <rect x="14.5" y="67" width="7" height="5.5" rx="1.2" fill="#FFE088" />
          <circle cx="18" cy="87" r="13.5" fill="url(#goldBauble)" stroke="#FFE088" strokeWidth="1.1" />
          <path d="M10 85 Q18 93 26 85" stroke="#7F1D1D" strokeWidth="1.1" fill="none" strokeOpacity="0.45" />
          <circle cx="14" cy="82" r="2" fill="#FFF8F0" fillOpacity="0.7" />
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
        <path
          d="M15 10 C11 5, 5 5, 2 10 C5 15, 11 15, 15 10 Z"
          fill="#15803D"
          stroke="#4ADE80"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
        <path
          d="M19 10 C23 5, 29 5, 32 10 C29 15, 23 15, 19 10 Z"
          fill="#15803D"
          stroke="#4ADE80"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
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
      className="pointer-events-none fixed inset-x-0 top-24 sm:top-24 z-10 overflow-hidden h-24"
    >
      <div className="animate-reindeer-flight flex items-center gap-1 w-max">
        <div className="flex items-center gap-2 pr-1 opacity-80">
          <span className="h-1 w-1 rounded-full bg-[#FFE088] animate-ping" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F2CA50] opacity-70" />
          <span className="h-1 w-1 rounded-full bg-[#FFF4D2] opacity-85" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
        </div>

        <svg
          width="164"
          height="54"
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

export function ChristmasBells() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <svg
        width="64"
        height="52"
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-bell-ring drop-shadow-[0_4px_12px_rgba(242,202,80,0.4)]"
      >
        {/* Left Golden Bell */}
        <g transform="rotate(-16 24 14)">
          <path
            d="M16 14 C16 9, 28 9, 28 14 L32 33 C33 36, 11 36, 12 33 Z"
            fill="url(#bellGold)"
            stroke="#FFE088"
            strokeWidth="1.1"
          />
          <circle cx="22" cy="36.5" r="3" fill="#B4831D" />
        </g>

        {/* Right Golden Bell */}
        <g transform="rotate(16 40 14)">
          <path
            d="M36 14 C36 9, 48 9, 48 14 L52 33 C53 36, 31 36, 32 33 Z"
            fill="url(#bellGold)"
            stroke="#FFE088"
            strokeWidth="1.1"
          />
          <circle cx="42" cy="36.5" r="3" fill="#B4831D" />
        </g>

        {/* Evergreen Holly Leaves behind bow */}
        <path d="M26 12 C20 6, 12 8, 10 14 C15 16, 22 16, 26 12 Z" fill="#15803D" />
        <path d="M38 12 C44 6, 52 8, 54 14 C49 16, 42 16, 38 12 Z" fill="#15803D" />

        {/* Crimson Ribbon Bow */}
        <path
          d="M32 13 C26 6, 19 8, 21 15 C23 18, 28 17, 32 14 Z"
          fill="#E11D48"
          stroke="#FDA4AF"
          strokeWidth="0.7"
        />
        <path
          d="M32 13 C38 6, 45 8, 43 15 C41 18, 36 17, 32 14 Z"
          fill="#E11D48"
          stroke="#FDA4AF"
          strokeWidth="0.7"
        />
        <circle cx="32" cy="13.5" r="3.4" fill="#BE123C" stroke="#FFE088" strokeWidth="0.9" />

        <defs>
          <linearGradient id="bellGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="50%" stopColor="#E5B942" />
            <stop offset="100%" stopColor="#9A6F14" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function FloatingSnowflakes() {
  const flakes = [
    { left: "6%", size: 16, delay: "0s", duration: "15s" },
    { left: "18%", size: 12, delay: "4s", duration: "19s" },
    { left: "82%", size: 15, delay: "2s", duration: "17s" },
    { left: "92%", size: 13, delay: "7s", duration: "14s" },
    { left: "50%", size: 11, delay: "9s", duration: "21s" },
    { left: "72%", size: 14, delay: "11s", duration: "18s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {flakes.map((f, idx) => (
        <svg
          key={idx}
          width={f.size}
          height={f.size}
          viewBox="0 0 24 24"
          fill="none"
          className="animate-snowflake-drift absolute -top-6 text-[#FFE088]/70"
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        >
          <path
            d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2" fill="#FFF8F0" />
        </svg>
      ))}
    </div>
  );
}

export function FestiveFooterScene() {
  return (
    <div className="mx-auto w-full max-w-[340px] pt-2" aria-hidden="true">
      <svg
        viewBox="0 0 340 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_4px_16px_rgba(242,202,80,0.22)]"
      >
        {/* Soft golden snow hill */}
        <path
          d="M 10 78 Q 170 58 330 78"
          stroke="rgba(212, 175, 55, 0.45)"
          strokeWidth="1.4"
          fill="none"
        />

        {/* Left Christmas Pine Tree */}
        <g transform="translate(46, 18)">
          <polygon points="24,0 6,28 42,28" fill="#14532D" stroke="#D4AF37" strokeWidth="0.9" />
          <polygon points="24,14 2,44 46,44" fill="#166534" stroke="#D4AF37" strokeWidth="0.9" />
          <rect x="20" y="44" width="8" height="10" rx="1" fill="#78350F" />
          <circle cx="24" cy="0" r="3" fill="#FFE088" />
          <circle cx="18" cy="24" r="2" fill="#FF5E6C" />
          <circle cx="30" cy="34" r="2" fill="#F2CA50" />
          <circle cx="15" cy="38" r="1.8" fill="#FFF8F0" />
        </g>

        {/* Center Tall Christmas Pine Tree */}
        <g transform="translate(142, 6)">
          <polygon points="28,0 10,26 46,26" fill="#14532D" stroke="#F2CA50" strokeWidth="1" />
          <polygon points="28,14 6,42 50,42" fill="#166534" stroke="#F2CA50" strokeWidth="1" />
          <polygon points="28,28 2,58 54,58" fill="#15803D" stroke="#F2CA50" strokeWidth="1" />
          <rect x="23" y="58" width="10" height="10" rx="1" fill="#78350F" />
          {/* Star on top */}
          <path
            d="M28 -6 L30 -1 L35 0 L30 2 L28 7 L26 2 L21 0 L26 -1 Z"
            fill="#FFE088"
          />
          <circle cx="22" cy="22" r="2.2" fill="#FF5E6C" />
          <circle cx="35" cy="34" r="2.2" fill="#FFE088" />
          <circle cx="19" cy="46" r="2.2" fill="#FFF8F0" />
          <circle cx="38" cy="50" r="2.2" fill="#FF5E6C" />
        </g>

        {/* Wrapped Christmas Gifts */}
        <g transform="translate(114, 54)">
          <rect x="0" y="4" width="18" height="16" rx="2" fill="#BE123C" stroke="#FFE088" strokeWidth="1" />
          <line x1="9" y1="4" x2="9" y2="20" stroke="#F2CA50" strokeWidth="2" />
          <line x1="0" y1="12" x2="18" y2="12" stroke="#F2CA50" strokeWidth="2" />
        </g>
        <g transform="translate(206, 56)">
          <rect x="0" y="2" width="16" height="14" rx="2" fill="#D4AF37" stroke="#FFF8F0" strokeWidth="0.9" />
          <line x1="8" y1="2" x2="8" y2="16" stroke="#9F1239" strokeWidth="2" />
          <line x1="0" y1="9" x2="16" y2="9" stroke="#9F1239" strokeWidth="2" />
        </g>

        {/* Right Christmas Pine Tree */}
        <g transform="translate(248, 22)">
          <polygon points="22,0 6,26 38,26" fill="#14532D" stroke="#D4AF37" strokeWidth="0.9" />
          <polygon points="22,12 2,40 42,40" fill="#166534" stroke="#D4AF37" strokeWidth="0.9" />
          <rect x="18" y="40" width="8" height="9" rx="1" fill="#78350F" />
          <circle cx="22" cy="0" r="2.8" fill="#FFE088" />
          <circle cx="16" cy="22" r="2" fill="#F2CA50" />
          <circle cx="28" cy="32" r="2" fill="#FF5E6C" />
        </g>
      </svg>
    </div>
  );
}
