export default function ChurchLogo({ size = 56 }: { size?: number }) {
  return (
    <div
      className="relative inline-flex items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#4A0B16]/70 backdrop-blur-md shadow-[0_0_24px_rgba(242,202,80,0.28)]"
      style={{ width: size, height: size }}
      aria-label="Logo Gereja"
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle starlight rays behind cross */}
        <path
          d="M24 4V9M24 39V44M8 22H12M36 22H40M13 11L16 14M35 11L32 14"
          stroke="#F2CA50"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        {/* Church arch / chapel silhouette */}
        <path
          d="M12 38V23L24 14L36 23V38"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 38H39"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Cross at center */}
        <path
          d="M24 10V29M19 19H29"
          stroke="#FFE088"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Arch doorway */}
        <path
          d="M20 38V33C20 30.7909 21.7909 29 24 29C26.2091 29 28 30.7909 28 33V38"
          stroke="#D4AF37"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
