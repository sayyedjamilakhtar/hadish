"use client";

import { useState } from "react";

interface ArabicSpeakButtonProps {
  arabic: string;
  isUrdu: boolean;
  compact?: boolean;
}

export default function ArabicSpeakButton({
  arabic,
  isUrdu,
  compact = false,
}: ArabicSpeakButtonProps) {
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [slowMode, setSlowMode] = useState(false);

  const handleSpeak = (slow = slowMode) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatusMsg(
        isUrdu
          ? "Browser voice uplabdh nahi hai — transliteration aur tashkeel se padhein."
          : "Device pronunciation audio is unavailable in this browser; please follow the vocalized Arabic and transliteration."
      );
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const cleaned = arabic.split("/")[0].trim();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = "ar-SA";
      utterance.rate = slow ? 0.62 : 0.85;

      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith("ar"));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      utterance.onerror = () => {
        setStatusMsg(
          isUrdu
            ? "Arabic voice pack available nahi hai; tashkeel aur transliteration dekhein."
            : "No Arabic speech voice installed on this device; rely on the vocalized script and transliteration."
        );
      };

      setStatusMsg(
        isUrdu
          ? "Device TTS preview chal raha hai (tajweed ke liye Qari se sunna behtar hai)."
          : "Playing device TTS preview (consult a Qari recording for exact tajweed)."
      );
      window.speechSynthesis.speak(utterance);
    } catch {
      setStatusMsg(
        isUrdu
          ? "Audio playback start nahi ho saka."
          : "Could not start audio playback on this device."
      );
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => handleSpeak(false)}
        title={isUrdu ? "Device pronunciation preview" : "Device pronunciation preview"}
        className="inline-flex items-center gap-1 rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F] text-[#5E3B28] hover:text-[#F9F2EA] border border-[#53542F]/20 px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0000EE]"
      >
        <span>🔊</span>
        <span>{isUrdu ? "Sunein" : "Listen"}</span>
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleSpeak(false)}
          className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-4 py-1.5 text-mint-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0000EE]"
        >
          <span>🔊</span>
          <span>{isUrdu ? "Pronunciation Preview" : "Listen (TTS Preview)"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            const next = !slowMode;
            setSlowMode(next);
            handleSpeak(next);
          }}
          className={`inline-flex items-center gap-1.5 rounded-[999px] px-3.5 py-1.5 text-mint-xs font-semibold border transition-all cursor-pointer ${
            slowMode
              ? "bg-[#5E3B28] text-[#FFFFFF] border-[#5E3B28]"
              : "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20 hover:border-[#53542F]"
          }`}
        >
          <span>🐢</span>
          <span>{isUrdu ? "Aahista Sunein (0.6×)" : "Slow Mode (0.6×)"}</span>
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

