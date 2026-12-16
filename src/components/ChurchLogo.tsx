import Image from "next/image";
import { EVENT_CONFIG } from "@/config/event";

export default function ChurchLogo({ size = 56 }: { size?: number }) {
  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4AF37]/80 bg-[#FFF8F0]/95 p-1 shadow-[0_0_24px_rgba(242,202,80,0.35)]"
      style={{ width: size, height: size }}
      aria-label={`Logo ${EVENT_CONFIG.churchName}`}
    >
      <div className="relative h-full w-full">
        <Image
          src={EVENT_CONFIG.logoUrl}
          alt={`Logo ${EVENT_CONFIG.churchName}`}
          fill
          sizes={`${size}px`}
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}
