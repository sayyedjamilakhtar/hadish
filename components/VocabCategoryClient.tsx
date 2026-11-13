"use client";

import { useState } from "react";
import Link from "next/link";
import { VocabCategory, VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import VocabWordCard from "./VocabWordCard";

interface VocabCategoryClientProps {
  category: VocabCategory;
  words: VocabWord[];
  prevCategory?: VocabCategory;
  nextCategory?: VocabCategory;
}

export default function VocabCategoryClient({
  category,
  words,
  prevCategory,
  nextCategory,
}: VocabCategoryClientProps) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    learnedSet: memorizedSet,
    bookmarkSet,
    toggleLearned: toggleMemorized,
    toggleBookmark,
  } = useWordbookStore();
  const [showBothLanguages, setShowBothLanguages] = useState(true);

  const catDoneCount = words.filter((w) => memorizedSet.has(w.rank)).length;
  const pct = words.length > 0 ? Math.round((catDoneCount / words.length) * 100) : 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <nav
        className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-[#B99A5B] transition-colors rounded-[10px] px-1">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/quranic-vocabs"
          className="hover:text-[#B99A5B] transition-colors rounded-[10px] px-1"
        >
          Quranic Vocabs
        </Link>
        <span>/</span>
        <span className="text-[#000000] font-medium">
          {isUrdu ? category.hinglishTitle : category.title}
        </span>
      </nav>

      {/* Category Header Card */}
      <header className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-5 sm:p-7 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-4">
          <div className="space-y-1.5 min-w-0 break-words">
            <div className="text-mint-xs font-semibold uppercase tracking-wider text-[#53542F]">
              {isUrdu ? `Category ${category.num}` : `Category ${category.num}`} &bull; {words.length}{" "}
              {isUrdu ? "Alfaaz" : "Words"}
            </div>
            <h1 className="font-serif-mint text-3xl sm:text-4xl text-[#000000] font-normal leading-tight break-words">
              {isUrdu ? category.hinglishTitle : category.title}
            </h1>
            <p className="text-mint-sm text-[#5E3B28] font-medium break-words">
              {isUrdu ? category.title : category.hinglishTitle}
            </p>
          </div>

          <div
            className="font-arabic text-2xl sm:text-3xl text-[#53542F] font-bold min-w-0 w-full sm:text-right leading-relaxed break-words"
            dir="rtl"
          >
            {category.arabicTitle}
          </div>
        </div>

        <p className="text-mint-sm sm:text-mint-base text-[#000000]/85 leading-relaxed">
          {isUrdu ? category.descriptionHinglish : category.descriptionEnglish}
        </p>

        {/* Progress & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#53542F]/15">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="h-2 w-32 sm:w-44 rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 overflow-hidden">
              <div
                className="h-full bg-[#53542F] rounded-[999px] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-mint-xs font-semibold text-[#5E3B28] tabular-nums">
              {catDoneCount} / {words.length} {isUrdu ? "yaad kiye gaye" : "memorized"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBothLanguages((prev) => !prev)}
              aria-pressed={showBothLanguages}
              className={`rounded-[999px] px-3 py-1.5 text-mint-xs font-semibold border transition-all cursor-pointer ${
                showBothLanguages
                  ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/20"
              }`}
            >
              {showBothLanguages ? "✓ Hinglish + English" : "Both Languages"}
            </button>
            <Link
              href={`/quranic-vocabs/flashcards?category=${category.slug}`}
              className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-xs font-semibold px-3.5 py-1.5 transition-colors"
            >
              {isUrdu ? "Flashcards Practice →" : "Practice Flashcards →"}
            </Link>
            <Link
              href={`/quranic-vocabs/print?category=${category.slug}`}
              className="rounded-[999px] bg-[#FFFFFF] hover:bg-[#53542F]/10 text-[#53542F] border border-[#53542F]/25 text-mint-xs font-semibold px-3.5 py-1.5 transition-colors"
            >
              {isUrdu ? "Print PDF" : "Print PDF"}
            </Link>
          </div>
        </div>
      </header>

      {/* Word Cards List */}
      <div className="space-y-4">
        {words.map((word) => (
          <VocabWordCard
            key={word.rank}
            word={word}
            isUrdu={isUrdu}
            showBothLanguages={showBothLanguages}
            isMemorized={memorizedSet.has(word.rank)}
            status={state.progressByRank[word.rank]?.status}
            isBookmarked={bookmarkSet.has(word.rank)}
            onToggleMemorized={toggleMemorized}
            onToggleBookmark={toggleBookmark}
          />
        ))}
      </div>

      {/* Prev / Next Category Navigation */}
      <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#53542F]/15">
        {prevCategory ? (
          <Link
            href={`/quranic-vocabs/${prevCategory.slug}`}
            className="rounded-[12px] bg-[#F9F2EA] hover:bg-[#53542F] text-[#53542F] hover:text-[#F9F2EA] border border-[#53542F]/20 px-4 py-3 text-mint-sm font-medium transition-all"
          >
            &larr; {prevCategory.num}. {isUrdu ? prevCategory.hinglishTitle : prevCategory.title}
          </Link>
        ) : (
          <Link
            href="/quranic-vocabs"
            className="rounded-[12px] bg-[#F9F2EA] hover:bg-[#53542F] text-[#53542F] hover:text-[#F9F2EA] border border-[#53542F]/20 px-4 py-3 text-mint-sm font-medium transition-all"
          >
            &larr; {isUrdu ? "All Categories" : "Back to Overview"}
          </Link>
        )}

        {nextCategory && (
          <Link
            href={`/quranic-vocabs/${nextCategory.slug}`}
            className="rounded-[12px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-4 py-3 text-mint-sm font-medium text-right transition-all"
          >
            {nextCategory.num}. {isUrdu ? nextCategory.hinglishTitle : nextCategory.title} &rarr;
          </Link>
        )}
      </footer>
    </div>
  );
}

