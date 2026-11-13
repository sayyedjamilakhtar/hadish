"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import ArabicSpeakButton from "./ArabicSpeakButton";

export default function VocabDailyClient({ words }: { words: VocabWord[] }) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    learnedSet,
    streaks,
    recordReview,
    updateSettings,
  } = useWordbookStore();

  const dailyGoal = state.settings.dailyGoal || 5;

  const todaysWords = useMemo(() => {
    const unlearned = words.filter((w) => !learnedSet.has(w.rank));
    return unlearned.slice(0, dailyGoal);
  }, [words, learnedSet, dailyGoal]);

  const [stepIdx, setStepIdx] = useState(0);
  const [revealRecall, setRevealRecall] = useState(false);
  const [completedSessionCount, setCompletedSessionCount] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);

  const currentWord = todaysWords[stepIdx];

  const handleCompleteWord = (rating: "again" | "good") => {
    if (!currentWord) return;
    recordReview(currentWord.rank, rating);
    setRevealRecall(false);
    setCompletedSessionCount((prev) => prev + 1);

    if (stepIdx + 1 >= todaysWords.length) {
      setSessionDone(true);
    } else {
      setStepIdx((prev) => prev + 1);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <nav className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#0000EE] px-1">Home</Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#0000EE] px-1">Quranic Vocabs</Link>
        <span>/</span>
        <span className="text-[#000000] font-semibold">
          {isUrdu ? "Rozana Sabaq (Daily Learning)" : "Daily Learning"}
        </span>
      </nav>

      {/* Daily Goal & Streak Header */}
      <header className="rounded-[20px] bg-[#53542F] text-[#F9F2EA] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-mint text-3xl text-[#FFFFFF] font-normal">
              {isUrdu ? "Aaj ka Sabaq (Daily Lesson)" : "Today's Learning Lesson"}
            </h1>
            <p className="text-mint-sm text-[#F9F2EA]/85 mt-1">
              {isUrdu
                ? `Rozana sirf ${dailyGoal} naye alfaaz • Taqreeban ${dailyGoal} minute ka mutala`
                : `${dailyGoal} new words today • Est. ${dailyGoal} min focused study`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 px-4 py-2 text-center">
              <div className="font-serif-mint text-2xl font-bold text-[#FFFFFF]">
                {streaks.currentStreak}
              </div>
              <div className="text-[11px] text-[#F9F2EA]/85">
                {isUrdu ? "Din Streak" : "Day Streak"}
              </div>
            </div>
            <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 px-4 py-2 text-center">
              <div className="font-serif-mint text-2xl font-bold text-[#FFFFFF]">
                {streaks.todayCount}
              </div>
              <div className="text-[11px] text-[#F9F2EA]/85">
                {isUrdu ? "Aaj Reviews" : "Reviewed Today"}
              </div>
            </div>
          </div>
        </div>

        {/* Daily Goal Selector */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F9F2EA]/15 text-mint-xs">
          <span className="text-[#F9F2EA]/85 font-semibold">
            {isUrdu ? "Rozana Hadaf (Daily Goal):" : "Daily Goal:"}
          </span>
          {[3, 5, 10, 15].map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => {
                updateSettings({ dailyGoal: goal });
                setStepIdx(0);
                setSessionDone(false);
                setRevealRecall(false);
              }}
              className={`rounded-[999px] px-3 py-1 font-semibold cursor-pointer transition-all ${
                dailyGoal === goal
                  ? "bg-[#F9F2EA] text-[#53542F]"
                  : "bg-[#6C6E3D] text-[#F9F2EA] hover:bg-[#FFFFFF]/20"
              }`}
            >
              {goal} {isUrdu ? "alfaaz" : "words"}
            </button>
          ))}
        </div>
      </header>

      {/* Active Guided Step Card */}
      {sessionDone || todaysWords.length === 0 ? (
        <div className="rounded-[24px] bg-[#F9F2EA] border border-[#53542F]/25 p-8 text-center space-y-4">
          <div className="font-serif-mint text-3xl text-[#53542F]">
            {todaysWords.length === 0
              ? isUrdu
                ? "MashaAllah! Aapne sabhi 600 Alfaaz seekh liye hain!"
                : "MashaAllah! You have learned all 600 entries!"
              : isUrdu
              ? "Aaj ka Sabaq Mukammal Hua!"
              : "Today's Lesson Complete!"}
          </div>
          <p className="text-mint-sm text-[#5E3B28] max-w-md mx-auto">
            {isUrdu
              ? `Aapne is session mein ${completedSessionCount} alfaaz ki mashq ki. Ab Flashcards ya Revision se pakka karein.`
              : `You completed ${completedSessionCount} word step(s) in this session. Strengthen retention with Flashcards or Revision next.`}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setStepIdx(0);
                setCompletedSessionCount(0);
                setSessionDone(false);
              }}
              className="rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/25 text-[#53542F] font-semibold text-mint-sm px-5 py-2.5 cursor-pointer"
            >
              {isUrdu ? "Agle Alfaaz Shuru Karein" : "Start Next Batch"}
            </button>
            <Link
              href="/quranic-vocabs/flashcards"
              className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] font-semibold text-mint-sm px-5 py-2.5"
            >
              {isUrdu ? "Flashcards & Quiz →" : "Practice Flashcards →"}
            </Link>
          </div>
        </div>
      ) : (
        currentWord && (
          <article className="rounded-[24px] bg-[#FFFFFF] border border-[#53542F]/20 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between text-mint-xs font-semibold text-[#5E3B28]">
              <span className="rounded-[999px] bg-[#F9F2EA] px-3 py-1">
                {isUrdu
                  ? `Lafz ${stepIdx + 1} / ${todaysWords.length}`
                  : `Word ${stepIdx + 1} of ${todaysWords.length}`}
              </span>
              <span className="tabular-nums">
                Rank #{currentWord.rank} &bull; {currentWord.frequency.toLocaleString()}&times;
              </span>
            </div>

            {/* Step 1-2: Arabic + Transliteration + Audio */}
            <div className="text-center py-4 bg-[#F9F2EA]/70 rounded-[20px] border border-[#53542F]/15 space-y-3">
              <div className="font-arabic text-5xl sm:text-6xl text-[#53542F] font-bold" dir="rtl">
                {currentWord.arabic}
              </div>
              <div className="text-mint-lg font-semibold text-[#5E3B28]">
                {currentWord.transliteration}
                {currentWord.root && (
                  <span className="ml-2 text-mint-xs bg-[#FFFFFF] px-2.5 py-0.5 rounded-[999px] border border-[#53542F]/20" dir="rtl">
                    Root: {currentWord.root}
                  </span>
                )}
              </div>
              <div className="flex justify-center">
                <ArabicSpeakButton
                  arabic={currentWord.arabic}
                  isUrdu={isUrdu}
                  wordRank={currentWord.rank}
                />
              </div>
            </div>

            {/* Step 3-6: Recall or Reveal */}
            {!revealRecall ? (
              <div className="text-center py-4 space-y-3">
                <p className="text-mint-sm text-[#5E3B28]">
                  {isUrdu
                    ? "Pehle khud yaad karne ki koshish karein, phir niche button dabayein:"
                    : "Try recalling the meaning first, then reveal the explanation:"}
                </p>
                <button
                  type="button"
                  onClick={() => setRevealRecall(true)}
                  className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] font-semibold text-mint-sm px-6 py-2.5 cursor-pointer"
                >
                  {isUrdu ? "Matlab aur Quran Misaal Dikhayein" : "Reveal Meaning & Quranic Example"}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-[14px] bg-[#F9F2EA] border border-[#53542F]/15 p-4">
                    <div className="text-[11px] font-semibold uppercase text-[#53542F]">
                      English Meaning
                    </div>
                    <div className="font-serif-mint text-2xl text-[#000000] mt-0.5">
                      {currentWord.englishMeaning}
                    </div>
                  </div>
                  <div className="rounded-[14px] bg-[#F9F2EA] border border-[#53542F]/15 p-4">
                    <div className="text-[11px] font-semibold uppercase text-[#53542F]">
                      Roman Urdu (Hinglish)
                    </div>
                    <div className="font-serif-mint text-2xl text-[#000000] mt-0.5">
                      {currentWord.hinglishMeaning}
                    </div>
                  </div>
                </div>

                <div className="rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/20 p-4 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-2 sm:gap-4">
                    <div className="min-w-0 space-y-1 break-words">
                      <span className="block text-mint-xs font-semibold text-[#53542F]">
                        {currentWord.exampleRef}
                      </span>
                      <p className="text-mint-sm text-[#000000] leading-relaxed break-words">
                        {isUrdu ? currentWord.exampleHinglish : currentWord.exampleEnglish}
                      </p>
                    </div>
                    <div className="font-arabic text-xl leading-[1.9] text-[#53542F] min-w-0 w-full text-right break-words" dir="rtl">
                      {currentWord.exampleArabic}
                    </div>
                  </div>
                  <p className="text-mint-xs text-[#5E3B28] pt-2 border-t border-[#53542F]/10">
                    <strong>{isUrdu ? "💡 Trick: " : "💡 Tip: "}</strong>
                    {isUrdu ? currentWord.memoryTipHinglish : currentWord.memoryTipEnglish}
                  </p>
                </div>

                {/* Step 8: Mark Learned or Revision */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleCompleteWord("again")}
                    className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#5E3B28]/15 text-[#5E3B28] border border-[#53542F]/25 px-5 py-2.5 text-mint-sm font-semibold cursor-pointer"
                  >
                    ↻ {isUrdu ? "Revision Mein Rakhein (10m)" : "Needs Revision (10m)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCompleteWord("good")}
                    className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-6 py-2.5 text-mint-sm font-semibold cursor-pointer shadow-xs"
                  >
                    ✓ {isUrdu ? "Yaad Ho Gaya — Agla Lafz →" : "Mark Learned & Continue →"}
                  </button>
                </div>
              </div>
            )}
          </article>
        )
      )}
    </div>
  );
}

