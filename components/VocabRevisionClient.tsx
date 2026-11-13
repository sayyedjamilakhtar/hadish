"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import ArabicSpeakButton from "./ArabicSpeakButton";

export default function VocabRevisionClient({ words }: { words: VocabWord[] }) {
  const { isUrdu } = useHadishLang();
  const { state, nowTs, revisionRanks, recordReview } = useWordbookStore();
  const [revealed, setRevealed] = useState(false);

  const wordMap = useMemo(() => {
    const map = new Map<number, VocabWord>();
    for (const w of words) map.set(w.rank, w);
    return map;
  }, [words]);

  const dueWords = useMemo(
    () => revisionRanks.map((r) => wordMap.get(r)).filter((w): w is VocabWord => Boolean(w)),
    [revisionRanks, wordMap]
  );

  const upcomingWords = useMemo(() => {
    if (!nowTs) return [];
    return Object.entries(state.progressByRank)
      .filter(([, p]) => p.status !== "revision" && new Date(p.nextReviewAt).getTime() > nowTs)
      .sort((a, b) => new Date(a[1].nextReviewAt).getTime() - new Date(b[1].nextReviewAt).getTime())
      .map(([rank, progress]) => ({
        word: wordMap.get(Number(rank)),
        progress,
      }))
      .filter((item): item is { word: VocabWord; progress: typeof item.progress } => Boolean(item.word));
  }, [state.progressByRank, wordMap, nowTs]);

  const currentDue = dueWords[0];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <nav className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#B99A5B] px-1">Home</Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#B99A5B] px-1">Quranic Vocabs</Link>
        <span>/</span>
        <span className="text-[#000000] font-semibold">
          {isUrdu ? "Revision Queue" : "Spaced Revision"}
        </span>
      </nav>

      <header className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-mint text-3xl text-[#000000] font-normal">
            {isUrdu ? "Spaced Repetition Revision" : "Spaced Revision Queue"}
          </h1>
          <p className="text-mint-sm text-[#5E3B28] mt-1">
            {isUrdu
              ? "Again (10m) • Difficult (1d) • Good (3d) • Easy (7d) ke mutabiq revision schedule."
              : "Review words due today using spaced intervals: Again (10m), Difficult (1d), Good (3d), Easy (7d)."}
          </p>
        </div>
        <div className="rounded-[14px] bg-[#53542F] text-[#F9F2EA] px-5 py-2.5 text-center shrink-0">
          <div className="font-serif-mint text-2xl font-bold">{dueWords.length}</div>
          <div className="text-[11px]">{isUrdu ? "Abhi Due Hain" : "Due Now"}</div>
        </div>
      </header>

      {/* Active Due Card */}
      {currentDue ? (
        <article className="rounded-[24px] bg-[#FFFFFF] border-2 border-[#53542F]/25 p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex items-center justify-between text-mint-xs font-semibold text-[#5E3B28]">
            <span>
              {isUrdu ? `${dueWords.length} alfaaz due hain` : `${dueWords.length} due in queue`}
            </span>
            <Link
              href={`/quranic-vocabs/word/${currentDue.rank}`}
              className="text-[#B99A5B] hover:underline"
            >
              Rank #{currentDue.rank} Detail →
            </Link>
          </div>

          <div className="text-center py-6 bg-[#F9F2EA]/70 rounded-[18px] space-y-2">
            <div className="font-arabic text-5xl text-[#53542F] font-bold" dir="rtl">
              {currentDue.arabic}
            </div>
            <div className="text-mint-base font-semibold text-[#5E3B28]">
              {currentDue.transliteration}
            </div>
            <div className="flex justify-center pt-1">
              <ArabicSpeakButton
                arabic={currentDue.arabic}
                isUrdu={isUrdu}
                compact
                wordRank={currentDue.rank}
              />
            </div>
          </div>

          {!revealed ? (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] font-semibold text-mint-sm px-6 py-2.5 cursor-pointer"
              >
                {isUrdu ? "Jawab Dikhayein" : "Reveal Answer"}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-[14px] bg-[#F9F2EA] border border-[#53542F]/15 p-4 space-y-1">
                <div className="font-serif-mint text-2xl text-[#000000]">
                  {isUrdu ? currentDue.hinglishMeaning : currentDue.englishMeaning}
                </div>
                <div className="text-mint-sm text-[#5E3B28]">
                  {isUrdu ? currentDue.englishMeaning : currentDue.hinglishMeaning}
                </div>
                <p className="text-mint-xs text-[#5E3B28] pt-2 border-t border-[#53542F]/10">
                  <strong>{currentDue.exampleRef}:</strong>{" "}
                  {isUrdu ? currentDue.exampleHinglish : currentDue.exampleEnglish}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "again" as const, title: "Again", sub: "10 min" },
                  { id: "difficult" as const, title: "Difficult", sub: "1 day" },
                  { id: "good" as const, title: "Good", sub: "3 days" },
                  { id: "easy" as const, title: "Easy", sub: "7 days" },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => {
                      recordReview(currentDue.rank, btn.id);
                      setRevealed(false);
                    }}
                    className={`rounded-[12px] border p-2.5 text-center cursor-pointer transition-all ${
                      btn.id === "easy" || btn.id === "good"
                        ? "bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] border-[#53542F]"
                        : "bg-[#F9F2EA] hover:bg-[#5E3B28]/15 text-[#5E3B28] border-[#53542F]/20"
                    }`}
                  >
                    <div className="text-mint-xs font-bold">{btn.title}</div>
                    <div className="text-[11px] opacity-85">{btn.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      ) : (
        <div className="rounded-[24px] bg-[#FFFFFF] border border-[#53542F]/20 p-8 text-center space-y-3">
          <div className="font-serif-mint text-2xl text-[#53542F]">
            {isUrdu ? "Abhi Koi Revision Due Nahi Hai!" : "All Caught Up — Zero Reviews Due!"}
          </div>
          <p className="text-mint-sm text-[#5E3B28] max-w-md mx-auto">
            {isUrdu
              ? "Aaj ka Sabaq ya Flashcards padhein; mushkil lagne wale alfaaz khud yahan Revision mein aa jayenge."
              : "Study Today's Lesson or Flashcards; any word rated 'Again' or scheduled for review will appear here automatically."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/quranic-vocabs/daily"
              className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] text-mint-sm font-semibold px-5 py-2"
            >
              {isUrdu ? "Daily Lesson Shuru Karein →" : "Go to Daily Learning →"}
            </Link>
            <Link
              href="/quranic-vocabs/flashcards"
              className="rounded-[999px] bg-[#F9F2EA] text-[#53542F] border border-[#53542F]/25 text-mint-sm font-semibold px-5 py-2"
            >
              Practice Flashcards
            </Link>
          </div>
        </div>
      )}

      {/* Upcoming Scheduled Reviews */}
      {upcomingWords.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif-mint text-2xl text-[#000000]">
            {isUrdu ? "Aane Wale Revision Schedule" : "Upcoming Scheduled Reviews"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {upcomingWords.slice(0, 12).map(({ word, progress }) => (
              <Link
                key={word.rank}
                href={`/quranic-vocabs/word/${word.rank}`}
                className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/15 hover:border-[#53542F] px-4 py-3 grid grid-cols-2 items-start gap-3"
              >
                <div className="min-w-0 break-words">
                  <div className="text-mint-sm font-semibold text-[#000000] leading-snug break-words">
                    #{word.rank} {word.transliteration} — {isUrdu ? word.hinglishMeaning : word.englishMeaning}
                  </div>
                  <div className="text-[11px] text-[#5E3B28]">
                    Next: {new Date(progress.nextReviewAt).toLocaleDateString()} &bull; {progress.status}
                  </div>
                </div>
                <span className="font-arabic text-2xl text-[#53542F] min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                  {word.arabic}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
