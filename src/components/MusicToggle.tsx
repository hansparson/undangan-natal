"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

interface MusicToggleProps {
  autoStartSignal: boolean;
}

export default function MusicToggle({ autoStartSignal }: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(EVENT_CONFIG.audioUrl);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0.7;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const playAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      // Mobile browser may block autoplay until direct user tap
      setIsPlaying(false);
    }
  };

  const pauseAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      void playAudio();
    }
  };

  useEffect(() => {
    if (autoStartSignal && !isPlaying) {
      void playAudio();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Bisukan musik latar" : "Putar musik latar Natal"}
      title={isPlaying ? "Bisukan musik" : "Putar musik Silent Night"}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#FFE088]/60 bg-[#D4AF37] text-[#24050A] shadow-[0_8px_28px_rgba(212,175,55,0.48)] transition hover:scale-105 active:scale-95"
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 animate-pulse" />
      ) : (
        <VolumeX className="h-5 w-5" />
      )}
    </button>
  );
}
