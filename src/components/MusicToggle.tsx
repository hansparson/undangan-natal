"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  autoStartSignal: boolean;
}

// Gentle "Silent Night" opening melody frequencies (Hz) for zero-asset ambient chime fallback
const SILENT_NIGHT_NOTES: Array<{ freq: number; duration: number }> = [
  { freq: 392.0, duration: 1.1 }, // G4
  { freq: 440.0, duration: 0.45 }, // A4
  { freq: 392.0, duration: 0.75 }, // G4
  { freq: 329.63, duration: 1.8 }, // E4
  { freq: 392.0, duration: 1.1 }, // G4
  { freq: 440.0, duration: 0.45 }, // A4
  { freq: 392.0, duration: 0.75 }, // G4
  { freq: 329.63, duration: 1.8 }, // E4
  { freq: 587.33, duration: 1.2 }, // D5
  { freq: 587.33, duration: 0.65 }, // D5
  { freq: 493.88, duration: 1.8 }, // B4
  { freq: 523.25, duration: 1.2 }, // C5
  { freq: 523.25, duration: 0.65 }, // C5
  { freq: 392.0, duration: 1.8 }, // G4
];

export default function MusicToggle({ autoStartSignal }: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const playingRef = useRef(false);

  const stopSynth = () => {
    playingRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playNextNote = () => {
    if (!playingRef.current) return;
    const ctx = ctxRef.current;
    if (!ctx) return;

    const note = SILENT_NIGHT_NOTES[noteIdxRef.current % SILENT_NIGHT_NOTES.length];
    noteIdxRef.current += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(note.freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(note.freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.06, now);

    // Soft music-box bell envelope
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.duration + 0.6);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + note.duration + 0.65);
    overtone.stop(now + note.duration + 0.65);

    timerRef.current = window.setTimeout(playNextNote, note.duration * 1000);
  };

  const startSynth = async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === "suspended") {
        await ctxRef.current.resume();
      }
      playingRef.current = true;
      setIsPlaying(true);
      playNextNote();
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      void startSynth();
    }
  };

  useEffect(() => {
    if (autoStartSignal && !playingRef.current) {
      void startSynth();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Bisukan musik latar" : "Putar musik latar Natal"}
      title={isPlaying ? "Bisukan musik" : "Putar musik Natal"}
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
