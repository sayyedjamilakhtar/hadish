"use client";

import React from "react";
import Link from "next/link";
import { VocabWord } from "@/types";
import ArabicSpeakButton from "./ArabicSpeakButton";

interface VocabCatalogCardProps {
  word: VocabWord;
  categoryNum: number;
  isUrdu: boolean;
  isBookmarked: boolean;
  isMemorized: boolean;
  onToggleBookmark: (rank: number) => void;
  onToggleMemorized?: (rank: number) => void;
}

export default function VocabCatalogCard({
  word,
  categoryNum,
  isUrdu,
  isBookmarked,
  isMemorized,
  onToggleBookmark,
}: VocabCatalogCardProps) {
  const posLabel =
    word.pos === "noun"
      ? "Ism"
      : word.pos === "verb"
      ? "Fi'l"
      : "Harf";

  return (
    <article
      className={`rounded-[18px] border transition-all flex flex-col justify-between group hover:shadow-md ${
        isMemorized
          ? "bg-[#F9F2EA]/45 border-[#B89352]/45 hover:border-[#53542F]"
          : "bg-[#FFFFFF] border-[#53542F]/20 hover:border-[#53542F]"
      } p-4`}
    >
      {/* Top Header: #Rank, Part of Speech, Frequency, Bookmark Ribbon */}
      <div className="flex items-center justify-between text-mint-xs text-[#5E3B28]">
        <div className="flex items-center gap-1.5 font-bold text-[#000000]">
          <span>#{word.rank}</span>
          <span className="rounded-[4px] bg-[#F9F2EA] px-1.5 py-0.5 text-[10px] font-medium text-[#5E3B28] border border-[#53542F]/15">
            {posLabel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] tabular-nums text-[#5E3B28] font-medium">
            {word.frequency.toLocaleString()}x
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleBookmark(word.rank);
            }}
            aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
            title={isBookmarked ? "Bookmarked" : "Bookmark this word"}
            className={`cursor-pointer transition-colors p-0.5 rounded-[4px] hover:bg-[#F9F2EA] ${
              isBookmarked
                ? "text-[#B89352]"
                : "text-[#53542F]/40 hover:text-[#53542F]"
            }`}
          >
            {isBookmarked ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M5 3v18l7-4 7 4V3H5z" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 3v18l7-4 7 4V3H5z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Middle Hero: Large Centered Arabic Word */}
      <Link
        href={`/quranic-vocabs/word/${word.rank}`}
        className="py-5 sm:py-6 text-center block focus-visible:outline-2 focus-visible:outline-[#B99A5B] rounded-[10px]"
        title={isUrdu ? "Mukammal Word Study safha kholein" : "Open full word study page"}
      >
        <div
          className="font-arabic text-4xl sm:text-[2.65rem] text-[#000000] group-hover:text-[#53542F] font-bold leading-normal transition-colors select-all"
          dir="rtl"
        >
          {word.arabic}
        </div>
      </Link>

      {/* Bottom Section: Transliteration, Audio, Meanings, Chapter */}
      <div className="border-t border-[#53542F]/15 pt-2.5 space-y-1">
        {/* Transliteration + Pronounce Audio Button */}
        <div className="flex items-center justify-between gap-1.5">
          <Link
            href={`/quranic-vocabs/word/${word.rank}`}
            className="font-semibold text-mint-sm text-[#000000] hover:text-[#53542F] transition-colors truncate"
          >
            {word.transliteration}
          </Link>
          <ArabicSpeakButton
            arabic={word.arabic}
            isUrdu={isUrdu}
            compact
            wordRank={word.rank}
          />
        </div>

        {/* English Meaning */}
        <div
          className="text-mint-xs font-medium text-[#000000]/90 leading-tight line-clamp-1"
          title={word.englishMeaning}
        >
          {word.englishMeaning}
        </div>

        {/* Roman Urdu / Hinglish Meaning */}
        <div
          className="text-[11px] text-[#5E3B28] leading-tight line-clamp-1 italic"
          title={word.hinglishMeaning}
        >
          {word.hinglishMeaning}
        </div>

        {/* Chapter Tag Footer & Study Link */}
        <div className="pt-1.5 flex items-center justify-between text-[10px] text-[#53542F]/75 uppercase tracking-wider font-semibold">
          <span>Ch {categoryNum}</span>
          <Link
            href={`/quranic-vocabs/word/${word.rank}`}
            className="hover:text-[#B99A5B] transition-colors font-medium normal-case"
          >
            Study &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

