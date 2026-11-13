"use client";

import { useEffect, useRef, useState } from "react";

interface ArabicSpeakButtonProps {
  arabic: string;
  isUrdu: boolean;
  compact?: boolean;
  wordRank?: number;
}

// Global reference so clicking a new word immediately stops any currently playing audio
let globalActiveAudio: HTMLAudioElement | null = null;
let globalActiveStopCallback: (() => void) | null = null;

export default function ArabicSpeakButton({
  arabic,
  isUrdu,
  compact = false,
  wordRank,
}: ArabicSpeakButtonProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const cleanArabic = arabic
    .split("/")[0]
    .replace(/[؛،؟]/g, "")
    .trim();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    if (globalActiveAudio === audioRef.current) {
      globalActiveAudio = null;
      globalActiveStopCallback = null;
    }
  };

  const handlePlayTTSFallback = (slow: boolean) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatusMsg(
        isUrdu
          ? "Audio uplabdh nahi hai; transliteration se padhein."
          : "Audio unavailable; please rely on transliteration."
      );
      setIsPlaying(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanArabic);
      utterance.lang = "ar-SA";
      utterance.rate = slow ? 0.65 : 0.85;

      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith("ar")
      );
      if (arVoice) {
        utterance.voice = arVoice;
      }

      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => {
        setIsPlaying(false);
        setStatusMsg(
          isUrdu
            ? "Pronunciation audio play nahi ho saka."
            : "Could not play audio pronunciation."
        );
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsPlaying(false);
    }
  };

  const handlePlay = (slow = slowMode) => {
    // If this specific button is already playing, toggle stop
    if (isPlaying) {
      handleStop();
      return;
    }

    // Stop any previously playing word across the app
    if (globalActiveStopCallback) {
      globalActiveStopCallback();
    }

    setStatusMsg("");
    setIsPlaying(true);

    try {
      // Prefer pre-generated local static MP3 for 0ms instantaneous response, fallback to dynamic /api/speak
      const audioUrl = wordRank
        ? `/audio/words/${wordRank}.mp3`
        : `/api/speak?text=${encodeURIComponent(cleanArabic)}`;

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      globalActiveAudio = audio;
      globalActiveStopCallback = () => {
        audio.pause();
        setIsPlaying(false);
      };

      audio.playbackRate = slow ? 0.72 : 1.0;

      audio.onplay = () => {
        setIsPlaying(true);
      };

      audio.onended = () => {
        setIsPlaying(false);
        if (globalActiveAudio === audio) {
          globalActiveAudio = null;
          globalActiveStopCallback = null;
        }
      };

      audio.onerror = () => {
        // If static audio file is missing or failed, try dynamic API endpoint then TTS fallback
        if (wordRank && audio.src && !audio.src.includes("/api/speak")) {
          const fallbackAudio = new Audio(`/api/speak?text=${encodeURIComponent(cleanArabic)}`);
          fallbackAudio.playbackRate = slow ? 0.72 : 1.0;
          fallbackAudio.onplay = () => setIsPlaying(true);
          fallbackAudio.onended = () => {
            setIsPlaying(false);
            if (globalActiveAudio === fallbackAudio) {
              globalActiveAudio = null;
              globalActiveStopCallback = null;
            }
          };
          fallbackAudio.onerror = () => handlePlayTTSFallback(slow);
          audioRef.current = fallbackAudio;
          globalActiveAudio = fallbackAudio;
          fallbackAudio.play().catch(() => handlePlayTTSFallback(slow));
          return;
        }
        handlePlayTTSFallback(slow);
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          handlePlayTTSFallback(slow);
        });
      }
    } catch {
      handlePlayTTSFallback(slow);
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handlePlay(false);
        }}
        aria-label={
          isPlaying
            ? isUrdu
              ? "Audio rokein"
              : "Stop audio"
            : isUrdu
            ? `Audio sunein: ${cleanArabic}`
            : `Listen to Arabic pronunciation of ${cleanArabic}`
        }
        title={
          isPlaying
            ? isUrdu
              ? "Rokein"
              : "Stop"
            : isUrdu
            ? "Arabic awaz sunein"
            : "Listen to smooth Arabic pronunciation"
        }
        className={`inline-flex items-center gap-1.5 rounded-[999px] border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
          isPlaying
            ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F] shadow-xs animate-pulse ring-2 ring-[#B89352]/40"
            : "bg-[#F9F2EA] hover:bg-[#53542F] text-[#5E3B28] hover:text-[#F9F2EA] border-[#53542F]/20"
        }`}
      >
        <span className={isPlaying ? "animate-bounce" : ""}>🔊</span>
        <span>
          {isPlaying
            ? isUrdu
              ? "Suniye..."
              : "Playing..."
            : isUrdu
            ? "Sunein"
            : "Listen"}
        </span>
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handlePlay(slowMode)}
          aria-label={
            isPlaying
              ? "Stop Arabic audio"
              : "Listen to high-quality Arabic pronunciation"
          }
          className={`inline-flex items-center gap-2 rounded-[999px] px-4 py-2 text-mint-xs font-semibold transition-all cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
            isPlaying
              ? "bg-[#53542F] text-[#F9F2EA] ring-2 ring-[#B89352]/40"
              : "bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA]"
          }`}
        >
          <span className={isPlaying ? "animate-bounce" : ""}>🔊</span>
          <span>
            {isPlaying
              ? isUrdu
                ? "Awaz Chal Rahi Hai (Rokein)"
                : "Playing Arabic Audio (Tap to Stop)"
              : isUrdu
              ? "Arabic Awaz Sunein"
              : "Listen Arabic Audio"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const next = !slowMode;
            setSlowMode(next);
            if (isPlaying) {
              handlePlay(next);
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-[999px] px-3.5 py-2 text-mint-xs font-semibold border transition-all cursor-pointer ${
            slowMode
              ? "bg-[#5E3B28] text-[#FFFFFF] border-[#5E3B28]"
              : "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20 hover:border-[#53542F]"
          }`}
          title={
            slowMode
              ? "Slow pronunciation mode is active"
              : "Enable slow tajweed/pronunciation speed"
          }
        >
          <span>🐢</span>
          <span>{isUrdu ? "Aahista (0.7×)" : "Slow Pace (0.7×)"}</span>
        </button>
      </div>

      {statusMsg && (
        <p className="text-[11px] text-[#5E3B28]/85 italic leading-snug">
          {statusMsg}
        </p>
      )}
    </div>
  );
}
