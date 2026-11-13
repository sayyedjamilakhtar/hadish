"use client";

import Link from "next/link";
import { VocabWord, WordLearningStatus } from "@/types";
import ArabicSpeakButton from "./ArabicSpeakButton";

interface VocabWordCardProps {
  word: VocabWord;
  isUrdu: boolean;
  showBothLanguages?: boolean;
  isMemorized: boolean;
  status?: WordLearningStatus;
  isBookmarked?: boolean;
  onToggleMemorized: (rank: number) => void;
  onToggleBookmark?: (rank: number) => void;
  categoryTitle?: string;
}

const POS_LABELS: Record<VocabWord["pos"], { urdu: string; english: string }> = {
  particle: { urdu: "Harf / Zameer", english: "Particle" },
  noun: { urdu: "Ism (Noun)", english: "Noun" },
  verb: { urdu: "Fe'l (Verb)", english: "Verb" },
};

export default function VocabWordCard({
  word,
  isUrdu,
  showBothLanguages = false,
  isMemorized,
  status,
  isBookmarked = false,
  onToggleMemorized,
  onToggleBookmark,
  categoryTitle,
}: VocabWordCardProps) {
  const posLabel = isUrdu ? POS_LABELS[word.pos].urdu : POS_LABELS[word.pos].english;
  const needsRevision = status === "revision";

  return (
    <article
      className={`rounded-[16px] border p-4 sm:p-5 transition-all shadow-[rgba(0,0,0,0.08)_0px_1px_2px_0px] ${
        isMemorized
          ? "bg-[#F9F2EA]/75 border-[#53542F]/40"
          : needsRevision
          ? "bg-[#F9F2EA]/40 border-[#B89352]/55"
          : "bg-[#FFFFFF] border-[#53542F]/15 hover:border-[#53542F]/40"
      }`}
    >
      {/* Card Header: Rank, Frequency, POS, Bookmark & Memorized Toggle */}
      <header className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#53542F]/10">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Link
            href={`/quranic-vocabs/word/${word.rank}`}
            className="inline-flex items-center justify-center rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-xs font-semibold px-2.5 py-0.5 tabular-nums transition-colors"
            title={isUrdu ? "Word detail kholein" : "Open word detail page"}
          >
            #{word.rank}
          </Link>
          <span className="inline-flex items-center rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#5E3B28] text-mint-xs font-medium px-2.5 py-0.5 tabular-nums">
            {word.frequency.toLocaleString()}&times; {isUrdu ? "Quran mein" : "in Quran"}
          </span>
          <span className="inline-flex items-center rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/15 text-[#53542F] text-mint-xs font-medium px-2.5 py-0.5">
            {posLabel}
          </span>
          {needsRevision && (
            <span className="inline-flex items-center rounded-[999px] bg-[#B89352]/20 border border-[#B89352]/40 text-[#5E3B28] text-[11px] font-semibold px-2 py-0.5">
              {isUrdu ? "↻ Revision Due" : "↻ Revision"}
            </span>
          )}
          {categoryTitle && (
            <span className="hidden sm:inline-flex items-center rounded-[999px] bg-[#F9F2EA]/70 text-[#5E3B28]/85 text-[11px] font-medium px-2.5 py-0.5">
              {categoryTitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <ArabicSpeakButton
            arabic={word.arabic}
            isUrdu={isUrdu}
            compact
            wordRank={word.rank}
          />

          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(word.rank)}
              aria-pressed={isBookmarked}
              title={isUrdu ? "Bookmark karein" : "Bookmark word"}
              className={`inline-flex items-center justify-center rounded-[999px] px-2.5 py-1 text-mint-xs font-semibold border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B99A5B] ${
                isBookmarked
                  ? "bg-[#B89352]/20 border-[#B89352] text-[#5E3B28]"
                  : "bg-[#FFFFFF] border-[#53542F]/20 text-[#5E3B28]/75 hover:border-[#53542F]"
              }`}
            >
              {isBookmarked ? "★" : "☆"}
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleMemorized(word.rank)}
            aria-pressed={isMemorized}
            className={`inline-flex items-center gap-1 rounded-[999px] px-3 py-1 text-mint-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B99A5B] ${
              isMemorized
                ? "bg-[#53542F] text-[#F9F2EA] shadow-2xs"
                : "bg-[#F9F2EA] text-[#5E3B28] border border-[#53542F]/20 hover:bg-[#53542F]/10 hover:text-[#53542F]"
            }`}
          >
            <span>{isMemorized ? "✓" : "+"}</span>
            <span>
              {isMemorized
                ? isUrdu
                  ? "Yaad Ho Gaya"
                  : "Learned"
                : isUrdu
                ? "Yaad Karein"
                : "Mark Learned"}
            </span>
          </button>
        </div>
      </header>

      {/* Main Word & Meaning Row */}
      <div className="pt-3.5 grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-5">
        <div className="sm:order-2 flex sm:flex-col items-center sm:items-end justify-between gap-2 min-w-0 bg-[#F9F2EA]/50 sm:bg-transparent px-3 py-2 sm:p-0 rounded-[12px]">
          <Link
            href={`/quranic-vocabs/word/${word.rank}`}
            className="font-arabic text-3xl sm:text-[2.1rem] leading-[1.7] text-[#53542F] hover:text-[#6C6E3D] font-bold transition-colors max-w-full min-w-0 break-words sm:text-right"
            dir="rtl"
          >
            {word.arabic}
          </Link>
          <div className="flex flex-wrap items-center gap-1.5 justify-end min-w-0">
            <span className="text-mint-xs font-semibold text-[#5E3B28]">
              {word.transliteration}
            </span>
            {word.root && (
              <span
                className="inline-flex items-center rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-2 py-0.5 text-[11px] text-[#5E3B28]"
                dir="rtl"
                title={isUrdu ? "Arabic Root (Madda)" : "Arabic Root"}
              >
                {word.root}
              </span>
            )}
          </div>
        </div>

        <div className="sm:order-1 min-w-0 space-y-1.5 break-words">
          <Link
            href={`/quranic-vocabs/word/${word.rank}`}
            className="block font-serif-mint text-xl sm:text-2xl text-[#000000] hover:text-[#53542F] leading-snug transition-colors break-words"
          >
            {isUrdu ? word.hinglishMeaning : word.englishMeaning}
          </Link>
          {showBothLanguages && (
            <div className="text-mint-sm text-[#5E3B28] font-medium break-words">
              <span className="text-mint-xs uppercase tracking-wider text-[#53542F]/80 mr-1.5">
                {isUrdu ? "English:" : "Roman Urdu:"}
              </span>
              {isUrdu ? word.englishMeaning : word.hinglishMeaning}
            </div>
          )}
          <div className="pt-0.5">
            <Link
              href={`/quranic-vocabs/word/${word.rank}`}
              className="text-mint-xs font-semibold text-[#B99A5B] hover:underline"
            >
              {isUrdu ? "Detail, Notes aur Related Words dekhein →" : "Open Word Study Page →"}
            </Link>
          </div>
        </div>
      </div>

      {/* Quranic Example + Memory Tip Callout */}
      <div className="mt-4 bg-[#F9F2EA] border border-[#53542F]/15 rounded-[12px] p-3.5 space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-4">
          <div className="min-w-0 order-2 sm:order-1 break-words">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#53542F] mb-0.5">
              {isUrdu ? "Quran se Misaal" : "Quranic Example"} &bull; {word.exampleRef}
            </div>
            <p className="text-mint-sm text-[#000000]/90 leading-relaxed break-words">
              {isUrdu ? word.exampleHinglish : word.exampleEnglish}
            </p>
          </div>
          <div
            className="font-arabic text-lg sm:text-xl leading-[1.9] text-[#53542F] font-normal order-1 sm:order-2 min-w-0 w-full text-right break-words"
            dir="rtl"
          >
            {word.exampleArabic}
          </div>
        </div>

        <div className="pt-2 border-t border-[#53542F]/10 text-mint-xs text-[#5E3B28] leading-relaxed">
          <span className="font-semibold text-[#53542F]">
            {isUrdu ? "💡 Yaad Rakhne ki Trick: " : "💡 Memory Tip: "}
          </span>
          {isUrdu ? word.memoryTipHinglish : word.memoryTipEnglish}
        </div>
      </div>
    </article>
  );
}
