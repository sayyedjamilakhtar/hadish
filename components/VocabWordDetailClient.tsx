"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { VocabCategory, VocabWord } from "@/types";
import {
  DEFAULT_COLLECTIONS,
  useHadishLang,
  useWordbookStore,
} from "@/lib/useVocabPreferences";
import ArabicSpeakButton from "./ArabicSpeakButton";

interface VocabWordDetailClientProps {
  word: VocabWord;
  category?: VocabCategory;
  relatedWords: VocabWord[];
  prevWord?: VocabWord;
  nextWord?: VocabWord;
}

export default function VocabWordDetailClient({
  word,
  category,
  relatedWords,
  prevWord,
  nextWord,
}: VocabWordDetailClientProps) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    hydrated,
    bookmarkSet,
    recordReview,
    toggleBookmark,
    saveWordNote,
    toggleWordCollection,
  } = useWordbookStore();

  const [noteDraft, setNoteDraft] = useState("");
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  useEffect(() => {
    if (hydrated) {
      setNoteDraft(state.notesByRank[word.rank] ?? "");
    }
  }, [hydrated, state.notesByRank, word.rank]);

  const progress = state.progressByRank[word.rank];
  const isBookmarked = bookmarkSet.has(word.rank);
  const wordCollections = state.collectionsByRank[word.rank] ?? [];

  const handleSaveNote = () => {
    saveWordNote(word.rank, noteDraft);
    setNoteSavedMsg(true);
    setTimeout(() => setNoteSavedMsg(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav
        className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-[#0000EE] transition-colors px-1">
          Home
        </Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#0000EE] transition-colors px-1">
          Quranic Vocabs
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link
              href={`/quranic-vocabs/${category.slug}`}
              className="hover:text-[#0000EE] transition-colors px-1"
            >
              {isUrdu ? category.hinglishTitle : category.title}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-[#000000] font-semibold">#{word.rank} {word.transliteration}</span>
      </nav>

      {/* Main Word Spotlight Card */}
      <article className="rounded-[24px] bg-[#FFFFFF] border border-[#53542F]/20 p-6 sm:p-8 space-y-6 shadow-[rgba(0,0,0,0.08)_0px_2px_10px_0px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#53542F]/15 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] text-mint-xs font-semibold px-3 py-1 tabular-nums">
              Rank #{word.rank}
            </span>
            <span className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#5E3B28] text-mint-xs font-medium px-3 py-1 tabular-nums">
              {word.frequency.toLocaleString()}&times; {isUrdu ? "Quran mein" : "occurrences"}
            </span>
            <span className="rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 text-[#53542F] text-mint-xs font-medium px-3 py-1 capitalize">
              {word.pos}
            </span>
            <span className="rounded-[999px] bg-[#F9F2EA]/70 text-[#5E3B28]/85 text-[11px] font-medium px-2.5 py-0.5">
              {isUrdu ? "Corpus Verified Entry" : "Corpus Verified Entry"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(word.rank)}
            aria-pressed={isBookmarked}
            className={`rounded-[999px] px-4 py-1.5 text-mint-xs font-semibold border transition-all cursor-pointer ${
              isBookmarked
                ? "bg-[#B89352]/25 border-[#B89352] text-[#5E3B28]"
                : "bg-[#F9F2EA] border-[#53542F]/20 text-[#5E3B28] hover:border-[#53542F]"
            }`}
          >
            {isBookmarked ? "★ Bookmarked" : "☆ Add Bookmark"}
          </button>
        </div>

        {/* Word Arabic + Meanings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-1 bg-[#F9F2EA] border border-[#53542F]/20 rounded-[20px] p-6 text-center space-y-2">
            <div className="font-arabic text-5xl sm:text-6xl text-[#53542F] font-bold leading-[1.6]" dir="rtl">
              {word.arabic}
            </div>
            <div className="text-mint-lg font-semibold text-[#5E3B28]">
              {word.transliteration}
            </div>
            {word.root && (
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 px-3 py-0.5 text-mint-xs text-[#5E3B28]">
                  <span>Root:</span>
                  <span className="font-arabic text-base font-bold text-[#53542F]" dir="rtl">
                    {word.root}
                  </span>
                </span>
              </div>
            )}
          </div>

          <div className="md:col-span-2 space-y-4">
            <div>
              <div className="text-mint-xs font-semibold uppercase tracking-wider text-[#5E3B28]">
                {isUrdu ? "Roman Urdu / Hinglish Meaning" : "Primary English Meaning"}
              </div>
              <h1 className="font-serif-mint text-3xl sm:text-4xl text-[#000000] font-normal mt-0.5">
                {isUrdu ? word.hinglishMeaning : word.englishMeaning}
              </h1>
            </div>

            <div className="rounded-[14px] bg-[#F9F2EA]/70 border border-[#53542F]/15 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#53542F]">
                {isUrdu ? "English Meaning" : "Roman Urdu / Hinglish"}
              </div>
              <div className="text-mint-base font-medium text-[#5E3B28] mt-0.5">
                {isUrdu ? word.englishMeaning : word.hinglishMeaning}
              </div>
            </div>

            <ArabicSpeakButton
              arabic={word.arabic}
              isUrdu={isUrdu}
              wordRank={word.rank}
            />
          </div>
        </div>

        {/* Quranic Example */}
        <section className="rounded-[16px] bg-[#F9F2EA] border border-[#53542F]/20 p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-5">
            <div className="min-w-0 order-2 sm:order-1 space-y-1.5 break-words">
              <span className="block text-mint-xs font-semibold uppercase tracking-wider text-[#53542F]">
                {isUrdu ? "Quranic Example" : "Quranic Example"} &bull; {word.exampleRef}
              </span>
              <p className="text-mint-base text-[#000000] font-medium leading-relaxed break-words">
                {isUrdu ? word.exampleHinglish : word.exampleEnglish}
              </p>
              <p className="text-mint-sm text-[#5E3B28] leading-relaxed break-words">
                {isUrdu ? word.exampleEnglish : word.exampleHinglish}
              </p>
            </div>
            <div
              className="font-arabic text-2xl text-[#53542F] font-bold order-1 sm:order-2 min-w-0 w-full text-right leading-[1.95] break-words"
              dir="rtl"
            >
              {word.exampleArabic}
            </div>
          </div>
          <div className="pt-2 border-t border-[#53542F]/15 text-mint-sm text-[#5E3B28]">
            <strong className="text-[#53542F]">
              {isUrdu ? "💡 Yaad Rakhne ki Trick: " : "💡 Memory & Context Note: "}
            </strong>
            {isUrdu ? word.memoryTipHinglish : word.memoryTipEnglish}
          </div>
        </section>

        {/* Spaced Repetition Learning Controls */}
        <section className="rounded-[16px] border border-[#53542F]/20 p-5 space-y-3 bg-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif-mint text-xl text-[#000000]">
                {isUrdu ? "Learning Status & Revision Schedule" : "Learning Status & Spaced Repetition"}
              </h2>
              <p className="text-mint-xs text-[#5E3B28]">
                {progress
                  ? isUrdu
                    ? `Current Status: ${progress.status.toUpperCase()} • Next Review: ${new Date(progress.nextReviewAt).toLocaleDateString()}`
                    : `Status: ${progress.status.toUpperCase()} • Next Review: ${new Date(progress.nextReviewAt).toLocaleDateString()}`
                  : isUrdu
                  ? "Abhi start nahi hua — niche rating choose karke schedule set karein."
                  : "Not started yet — rate how well you know this word to schedule review."}
              </p>
            </div>

            <Link
              href="/quranic-vocabs/flashcards"
              className="text-mint-xs font-semibold text-[#0000EE] hover:underline"
            >
              {isUrdu ? "Flashcards mein practice karein →" : "Practice in Flashcards →"}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {[
              { id: "again" as const, label: "Again", sub: "10 min (Revision)", cls: "bg-[#5E3B28]/10 text-[#5E3B28] border-[#5E3B28]/30 hover:bg-[#5E3B28]/20" },
              { id: "difficult" as const, label: "Difficult", sub: "1 day", cls: "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/25 hover:border-[#53542F]" },
              { id: "good" as const, label: "Good (Learned)", sub: "3 days", cls: "bg-[#53542F]/10 text-[#53542F] border-[#53542F]/35 hover:bg-[#53542F]/20" },
              { id: "easy" as const, label: "Easy (Mastered)", sub: "7 days", cls: "bg-[#53542F] text-[#F9F2EA] border-[#53542F] hover:bg-[#6C6E3D]" },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => recordReview(word.rank, btn.id)}
                className={`rounded-[12px] border p-2.5 text-center transition-all cursor-pointer ${btn.cls}`}
              >
                <div className="text-mint-xs font-bold">{btn.label}</div>
                <div className="text-[11px] opacity-80">{btn.sub}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Personal Collections & Notes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[16px] border border-[#53542F]/20 p-4 space-y-2.5 bg-[#F9F2EA]/40">
            <h2 className="font-serif-mint text-lg text-[#000000]">
              {isUrdu ? "Custom Collections" : "Save to Collections"}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {DEFAULT_COLLECTIONS.map((col) => {
                const active = wordCollections.includes(col);
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => toggleWordCollection(word.rank, col)}
                    className={`rounded-[999px] px-3 py-1 text-mint-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                        : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/20 hover:border-[#53542F]"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {col}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[16px] border border-[#53542F]/20 p-4 space-y-2 bg-[#F9F2EA]/40">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-mint text-lg text-[#000000]">
                {isUrdu ? "Personal Study Notes" : "Personal Notes"}
              </h2>
              {noteSavedMsg && (
                <span className="text-[11px] font-semibold text-[#53542F]">✓ Saved</span>
              )}
            </div>
            <textarea
              rows={2}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder={
                isUrdu
                  ? "Apna koi note ya Salah ka connection likhein..."
                  : "Write your own note or reminder for this word..."
              }
              className="w-full rounded-[10px] border border-[#53542F]/25 bg-[#FFFFFF] p-2.5 text-mint-xs text-[#000000] focus:outline-none focus:border-[#53542F]"
            />
            <button
              type="button"
              onClick={handleSaveNote}
              className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-xs font-semibold px-4 py-1.5 cursor-pointer"
            >
              {isUrdu ? "Note Save Karein" : "Save Note"}
            </button>
          </div>
        </section>
      </article>

      {/* Related Words Sharing Root or Category */}
      {relatedWords.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif-mint text-2xl text-[#000000]">
            {word.root
              ? isUrdu
                ? `Ek Hi Root (${word.root}) ke Related Alfaaz`
                : `Related Words Sharing Root (${word.root})`
              : isUrdu
              ? "Isi Category ke Aur Alfaaz"
              : "Related Words in This Category"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {relatedWords.map((rel) => (
              <Link
                key={rel.rank}
                href={`/quranic-vocabs/word/${rel.rank}`}
                className="rounded-[14px] bg-[#FFFFFF] hover:bg-[#F9F2EA]/70 border border-[#53542F]/20 hover:border-[#53542F] p-4 grid grid-cols-2 items-start gap-3 transition-all"
              >
                <div className="min-w-0 break-words">
                  <div className="text-mint-xs font-semibold text-[#5E3B28]">
                    #{rel.rank} &bull; {rel.transliteration}
                  </div>
                  <div className="text-mint-sm font-semibold text-[#000000] break-words leading-snug mt-0.5">
                    {isUrdu ? rel.hinglishMeaning : rel.englishMeaning}
                  </div>
                </div>
                <div className="font-arabic text-2xl text-[#53542F] font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                  {rel.arabic}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Word Footer */}
      <footer className="flex items-center justify-between gap-3 pt-2 border-t border-[#53542F]/15">
        {prevWord ? (
          <Link
            href={`/quranic-vocabs/word/${prevWord.rank}`}
            className="rounded-[12px] bg-[#F9F2EA] hover:bg-[#53542F] text-[#53542F] hover:text-[#F9F2EA] border border-[#53542F]/20 px-4 py-2.5 text-mint-sm font-medium transition-all"
          >
            &larr; #{prevWord.rank} {prevWord.transliteration}
          </Link>
        ) : (
          <span />
        )}

        {nextWord && (
          <Link
            href={`/quranic-vocabs/word/${nextWord.rank}`}
            className="rounded-[12px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-4 py-2.5 text-mint-sm font-medium transition-all"
          >
            #{nextWord.rank} {nextWord.transliteration} &rarr;
          </Link>
        )}
      </footer>
    </div>
  );
}

