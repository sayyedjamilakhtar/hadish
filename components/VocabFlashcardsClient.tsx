"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ReviewRating, VocabCategory, VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import ArabicSpeakButton from "./ArabicSpeakButton";

interface VocabFlashcardsClientProps {
  categories: VocabCategory[];
  words: VocabWord[];
}

type FlashcardDirection = "ar-to-en" | "ar-to-ur" | "en-to-ar" | "mixed";
type QuizFormat = "ar-to-en" | "ar-to-ur" | "en-to-ar" | "mixed";

interface QuizQuestion {
  target: VocabWord;
  options: VocabWord[];
  direction: "ar-to-en" | "ar-to-ur" | "en-to-ar";
}

function buildQuizQuestions(
  pool: VocabWord[],
  allWords: VocabWord[],
  format: QuizFormat,
  count = 10
): QuizQuestion[] {
  const source = pool.length >= 4 ? pool : allWords;
  const shuffled = [...source]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(count, source.length));

  const dirs: ("ar-to-en" | "ar-to-ur" | "en-to-ar")[] = [
    "ar-to-en",
    "ar-to-ur",
    "en-to-ar",
  ];

  return shuffled.map((target, idx) => {
    const distractors = allWords
      .filter((w) => w.rank !== target.rank)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    const direction = format === "mixed" ? dirs[idx % dirs.length] : format;
    return { target, options, direction };
  });
}

export default function VocabFlashcardsClient({
  categories,
  words,
}: VocabFlashcardsClientProps) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    learnedSet,
    learnedCount,
    bookmarkSet,
    revisionRanks,
    recordReview,
    toggleBookmark,
    recordQuizAttempt,
  } = useWordbookStore();

  const [mode, setMode] = useState<"flashcards" | "quiz">("flashcards");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [onlyDifficult, setOnlyDifficult] = useState(false);
  const [flashDir, setFlashDir] = useState<FlashcardDirection>("mixed");
  const [quizFormat, setQuizFormat] = useState<QuizFormat>("mixed");

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedRank, setSelectedRank] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missedWords, setMissedWords] = useState<VocabWord[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  // Respect ?category= and ?tab=quiz query params cleanly
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    const tabParam = params.get("tab");
    if (catParam && categories.some((c) => c.slug === catParam)) {
      setSelectedCategory(catParam);
    }
    if (tabParam === "quiz") {
      setMode("quiz");
    }
  }, [categories]);

  const deck = useMemo(() => {
    const revSet = new Set(revisionRanks);
    return words.filter((w) => {
      if (selectedCategory !== "all" && w.categorySlug !== selectedCategory) return false;
      if (onlyUnlearned && learnedSet.has(w.rank)) return false;
      if (onlyDifficult && !revSet.has(w.rank) && state.progressByRank[w.rank]?.status !== "learning") {
        return false;
      }
      return true;
    });
  }, [words, selectedCategory, onlyUnlearned, onlyDifficult, learnedSet, revisionRanks, state.progressByRank]);

  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, onlyUnlearned, onlyDifficult]);

  const currentWord = deck[cardIndex];
  const effectiveFlashDir = useMemo(() => {
    if (flashDir !== "mixed") return flashDir;
    const dirs: ("ar-to-en" | "ar-to-ur" | "en-to-ar")[] = [
      "ar-to-ur",
      "ar-to-en",
      "en-to-ar",
    ];
    return dirs[cardIndex % dirs.length];
  }, [flashDir, cardIndex]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleRateAndAdvance = useCallback(
    (rating: ReviewRating) => {
      if (!currentWord) return;
      recordReview(currentWord.rank, rating);
      setIsFlipped(false);
      if ((onlyUnlearned && (rating === "good" || rating === "easy")) && deck.length > 1) {
        setCardIndex((prev) => (prev >= deck.length - 1 ? 0 : prev));
      } else {
        setCardIndex((prev) => (deck.length > 0 ? (prev + 1) % deck.length : 0));
      }
    },
    [currentWord, recordReview, onlyUnlearned, deck.length]
  );

  // Keyboard shortcuts
  useEffect(() => {
    if (mode !== "flashcards" || deck.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "SELECT")) return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, deck.length, goNext, goPrev]);

  const startQuiz = useCallback(
    (overrideFormat?: QuizFormat) => {
      const fmt = overrideFormat ?? quizFormat;
      const pool =
        selectedCategory === "all"
          ? words
          : words.filter((w) => w.categorySlug === selectedCategory);
      setQuizQuestions(buildQuizQuestions(pool, words, fmt, 10));
      setQuizIdx(0);
      setSelectedRank(null);
      setScore(0);
      setMissedWords([]);
      setQuizFinished(false);
    },
    [selectedCategory, words, quizFormat]
  );

  useEffect(() => {
    if (mode === "quiz" && quizQuestions.length === 0) {
      startQuiz();
    }
  }, [mode, quizQuestions.length, startQuiz]);

  const handleSelectQuizOption = (optionRank: number) => {
    if (selectedRank !== null || quizFinished) return;
    setSelectedRank(optionRank);
    const currentQ = quizQuestions[quizIdx];
    if (!currentQ) return;
    if (optionRank === currentQ.target.rank) {
      setScore((prev) => prev + 1);
      recordReview(currentQ.target.rank, "good");
    } else {
      setMissedWords((prev) => [...prev, currentQ.target]);
      recordReview(currentQ.target.rank, "again");
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      recordQuizAttempt(quizFormat, score, quizQuestions.length);
    } else {
      setQuizIdx((prev) => prev + 1);
      setSelectedRank(null);
    }
  };

  const currentQuestion = quizQuestions[quizIdx];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#B99A5B] px-1">Home</Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#B99A5B] px-1">Quranic Vocabs</Link>
        <span>/</span>
        <span className="text-[#000000] font-semibold">Smart Flashcards &amp; Quiz</span>
      </nav>

      {/* Header & Controls */}
      <header className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-mint text-3xl text-[#000000] font-normal">
              {isUrdu ? "Smart Flashcards & Practice Quiz" : "Smart Flashcards & Practice Quiz"}
            </h1>
            <p className="text-mint-sm text-[#5E3B28] mt-0.5">
              {isUrdu
                ? `Yaad kiye gaye: ${learnedCount} / ${words.length} • Revision Due: ${revisionRanks.length}`
                : `Learned: ${learnedCount} / ${words.length} • Due for Revision: ${revisionRanks.length}`}
            </p>
          </div>

          <div className="inline-flex items-center bg-[#FFFFFF] p-1 rounded-[999px] border border-[#53542F]/20 self-start" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "flashcards"}
              onClick={() => setMode("flashcards")}
              className={`px-4 py-1.5 rounded-[999px] text-mint-xs font-semibold transition-all cursor-pointer ${
                mode === "flashcards" ? "bg-[#53542F] text-[#F9F2EA]" : "text-[#5E3B28] hover:text-[#000000]"
              }`}
            >
              Flashcards
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "quiz"}
              onClick={() => {
                setMode("quiz");
                startQuiz();
              }}
              className={`px-4 py-1.5 rounded-[999px] text-mint-xs font-semibold transition-all cursor-pointer ${
                mode === "quiz" ? "bg-[#53542F] text-[#F9F2EA]" : "text-[#5E3B28] hover:text-[#000000]"
              }`}
            >
              Practice Quiz (10)
            </button>
          </div>
        </div>

        {/* Category + Mode Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#53542F]/15">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Choose vocabulary category"
            className="bg-[#FFFFFF] border border-[#53542F]/25 rounded-[10px] px-3 py-2 text-mint-sm text-[#000000] focus:outline-none"
          >
            <option value="all">
              {isUrdu ? `Sab Categories (${words.length} Alfaaz)` : `All Categories (${words.length} Words)`}
            </option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.num}. {isUrdu ? c.hinglishTitle : c.title} ({c.wordCount ?? 0})
              </option>
            ))}
          </select>

          {mode === "flashcards" ? (
            <select
              value={flashDir}
              onChange={(e) => setFlashDir(e.target.value as FlashcardDirection)}
              aria-label="Flashcard prompt direction"
              className="bg-[#FFFFFF] border border-[#53542F]/25 rounded-[10px] px-3 py-2 text-mint-sm text-[#000000] focus:outline-none"
            >
              <option value="mixed">Mode: Mixed Practice</option>
              <option value="ar-to-ur">Mode: Arabic → Roman Urdu</option>
              <option value="ar-to-en">Mode: Arabic → English</option>
              <option value="en-to-ar">Mode: Meaning → Arabic</option>
            </select>
          ) : (
            <select
              value={quizFormat}
              onChange={(e) => {
                const nextFmt = e.target.value as QuizFormat;
                setQuizFormat(nextFmt);
                startQuiz(nextFmt);
              }}
              aria-label="Quiz type"
              className="bg-[#FFFFFF] border border-[#53542F]/25 rounded-[10px] px-3 py-2 text-mint-sm text-[#000000] focus:outline-none"
            >
              <option value="mixed">Quiz: Mixed Challenge</option>
              <option value="ar-to-en">Quiz: Arabic → English</option>
              <option value="ar-to-ur">Quiz: Arabic → Roman Urdu</option>
              <option value="en-to-ar">Quiz: English → Arabic</option>
            </select>
          )}
        </div>

        {mode === "flashcards" && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyUnlearned((p) => !p)}
              aria-pressed={onlyUnlearned}
              className={`rounded-[999px] px-3.5 py-1 text-mint-xs font-semibold border cursor-pointer ${
                onlyUnlearned
                  ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/20"
              }`}
            >
              {onlyUnlearned ? "✓ Unlearned Only" : "Unlearned Only"}
            </button>
            <button
              type="button"
              onClick={() => setOnlyDifficult((p) => !p)}
              aria-pressed={onlyDifficult}
              className={`rounded-[999px] px-3.5 py-1 text-mint-xs font-semibold border cursor-pointer ${
                onlyDifficult
                  ? "bg-[#5E3B28] text-[#FFFFFF] border-[#5E3B28]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/20"
              }`}
            >
              {onlyDifficult ? "✓ Difficult / Revision Words" : "Difficult & Revision Only"}
            </button>
          </div>
        )}
      </header>

      {/* FLASHCARDS VIEW */}
      {mode === "flashcards" && (
        <>
          {deck.length === 0 ? (
            <div className="text-center py-14 px-6 rounded-[24px] bg-[#F9F2EA]/70 border border-[#53542F]/20 space-y-3">
              <div className="font-serif-mint text-2xl text-[#53542F]">
                {isUrdu
                  ? "Is filter mein koi card bacha nahi hai."
                  : "No flashcards match the active filter."}
              </div>
              <button
                type="button"
                onClick={() => {
                  setOnlyUnlearned(false);
                  setOnlyDifficult(false);
                }}
                className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] text-mint-sm font-semibold px-5 py-2 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            currentWord && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-mint-xs font-semibold text-[#5E3B28] px-1">
                  <span className="tabular-nums">
                    Card {cardIndex + 1} / {deck.length} &bull;{" "}
                    {effectiveFlashDir === "en-to-ar"
                      ? "Meaning → Arabic"
                      : effectiveFlashDir === "ar-to-ur"
                      ? "Arabic → Roman Urdu"
                      : "Arabic → English"}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(currentWord.rank)}
                      className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-2.5 py-0.5 cursor-pointer"
                    >
                      {bookmarkSet.has(currentWord.rank) ? "★ Bookmarked" : "☆ Bookmark"}
                    </button>
                    <Link
                      href={`/quranic-vocabs/word/${currentWord.rank}`}
                      className="text-[#B99A5B] hover:underline"
                    >
                      Detail →
                    </Link>
                  </div>
                </div>

                {/* Flip Card Surface */}
                <button
                  type="button"
                  onClick={() => setIsFlipped((p) => !p)}
                  className="w-full text-left rounded-[24px] bg-[#FFFFFF] border-2 border-[#53542F]/25 hover:border-[#53542F] p-6 sm:p-10 shadow-sm transition-all cursor-pointer min-h-[290px] flex flex-col justify-between"
                  aria-label="Flip flashcard"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] text-mint-xs font-semibold px-3 py-0.5 tabular-nums">
                        #{currentWord.rank}
                      </span>
                      <span className="rounded-[999px] bg-[#F9F2EA] text-[#5E3B28] text-mint-xs font-medium px-3 py-0.5 tabular-nums">
                        {currentWord.frequency.toLocaleString()}&times;
                      </span>
                    </div>
                    {learnedSet.has(currentWord.rank) && (
                      <span className="rounded-[999px] bg-[#53542F]/10 text-[#53542F] text-mint-xs font-semibold px-3 py-0.5">
                        ✓ Learned
                      </span>
                    )}
                  </div>

                  {!isFlipped ? (
                    <div className="py-8 text-center space-y-3">
                      {effectiveFlashDir === "en-to-ar" ? (
                        <>
                          <div className="font-serif-mint text-3xl sm:text-4xl text-[#000000]">
                            {currentWord.englishMeaning}
                          </div>
                          <div className="text-mint-base font-medium text-[#5E3B28]">
                            {currentWord.hinglishMeaning}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="font-arabic text-5xl sm:text-6xl text-[#53542F] font-bold leading-[1.7]" dir="rtl">
                            {currentWord.arabic}
                          </div>
                          <div className="text-mint-lg font-semibold text-[#5E3B28]">
                            {currentWord.transliteration}
                          </div>
                        </>
                      )}
                      <p className="text-mint-xs text-[#5E3B28]/70 pt-2">
                        {isUrdu
                          ? "Jawab dekhne ke liye card par tap karein (ya Space dabayein)"
                          : "Tap card or press Space to reveal"}
                      </p>
                    </div>
                  ) : (
                    <div className="py-3 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-4 border-b border-[#53542F]/15 pb-3">
                        <div className="min-w-0 break-words">
                          <div className="font-serif-mint text-2xl sm:text-3xl text-[#000000] break-words">
                            {isUrdu ? currentWord.hinglishMeaning : currentWord.englishMeaning}
                          </div>
                          <div className="text-mint-sm text-[#5E3B28] font-medium mt-0.5 break-words">
                            {isUrdu ? currentWord.englishMeaning : currentWord.hinglishMeaning}
                          </div>
                        </div>
                        <div className="text-right min-w-0 w-full break-words">
                          <div className="font-arabic text-3xl text-[#53542F] font-bold leading-relaxed break-words" dir="rtl">
                            {currentWord.arabic}
                          </div>
                          <div className="text-mint-xs text-[#5E3B28]">
                            {currentWord.transliteration} {currentWord.root ? `• Root: ${currentWord.root}` : ""}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#F9F2EA] rounded-[12px] p-3.5 border border-[#53542F]/15">
                        <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-2 sm:gap-4">
                          <div className="min-w-0 space-y-1 break-words">
                            <span className="block text-mint-xs font-semibold text-[#53542F]">
                              {currentWord.exampleRef}
                            </span>
                            <p className="text-mint-sm text-[#000000]/85 leading-relaxed break-words">
                              {isUrdu ? currentWord.exampleHinglish : currentWord.exampleEnglish}
                            </p>
                          </div>
                          <div className="font-arabic text-lg leading-[1.85] text-[#53542F] min-w-0 w-full text-right break-words" dir="rtl">
                            {currentWord.exampleArabic}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-center text-[11px] text-[#5E3B28]/60">
                    {isFlipped ? "Tap to flip back" : "Tap to reveal answer"}
                  </div>
                </button>

                {/* Audio + Spaced Repetition Ratings */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F]/15 text-[#53542F] border border-[#53542F]/20 px-4 py-1.5 text-mint-xs font-semibold cursor-pointer"
                    >
                      &larr; Prev
                    </button>

                    <ArabicSpeakButton
                      arabic={currentWord.arabic}
                      isUrdu={isUrdu}
                      compact
                      wordRank={currentWord.rank}
                    />

                    <button
                      type="button"
                      onClick={goNext}
                      className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F]/15 text-[#53542F] border border-[#53542F]/20 px-4 py-1.5 text-mint-xs font-semibold cursor-pointer"
                    >
                      Next &rarr;
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "again" as const, label: "Again", sub: "10 min" },
                      { id: "difficult" as const, label: "Difficult", sub: "1 day" },
                      { id: "good" as const, label: "Good", sub: "3 days" },
                      { id: "easy" as const, label: "Easy", sub: "7 days" },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => handleRateAndAdvance(btn.id)}
                        className={`rounded-[12px] border p-2.5 text-center transition-all cursor-pointer ${
                          btn.id === "easy" || btn.id === "good"
                            ? "bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] border-[#53542F]"
                            : "bg-[#FFFFFF] hover:bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/25"
                        }`}
                      >
                        <div className="text-mint-xs font-bold">{btn.label}</div>
                        <div className="text-[11px] opacity-85">{btn.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </>
      )}

      {/* QUIZ VIEW */}
      {mode === "quiz" && (
        <>
          {quizFinished ? (
            <div className="rounded-[24px] bg-[#F9F2EA] border border-[#53542F]/25 p-8 text-center space-y-4">
              <div className="font-serif-mint text-3xl text-[#53542F]">
                {isUrdu ? "Quiz Mukammal Hua!" : "Quiz Summary"}
              </div>
              <div className="font-serif-mint text-5xl font-bold text-[#000000] tabular-nums">
                {score} / {quizQuestions.length} ({Math.round((score / Math.max(1, quizQuestions.length)) * 100)}%)
              </div>
              {missedWords.length > 0 && (
                <div className="text-left max-w-lg mx-auto bg-[#FFFFFF] rounded-[14px] border border-[#53542F]/20 p-4 space-y-2">
                  <div className="text-mint-xs font-semibold text-[#5E3B28]">
                    {isUrdu
                      ? "Yeh alfaaz Revision Queue mein add kar diye gaye hain:"
                      : "Flagged for Revision:"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {missedWords.map((mw) => (
                      <Link
                        key={mw.rank}
                        href={`/quranic-vocabs/word/${mw.rank}`}
                        className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-1 text-mint-xs text-[#53542F] font-semibold"
                      >
                        #{mw.rank} {mw.transliteration} ({mw.arabic})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-sm font-semibold px-6 py-2.5 cursor-pointer"
                >
                  {isUrdu ? "Naya Quiz Shuru Karein →" : "Play Again →"}
                </button>
                <Link
                  href="/quranic-vocabs/revision"
                  className="rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/25 text-[#53542F] text-mint-sm font-semibold px-5 py-2.5"
                >
                  Open Revision Queue
                </Link>
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div className="rounded-[24px] bg-[#FFFFFF] border border-[#53542F]/20 p-5 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between text-mint-xs font-semibold text-[#5E3B28]">
                  <span className="tabular-nums">
                    Question {quizIdx + 1} / {quizQuestions.length}
                  </span>
                  <span className="tabular-nums text-[#53542F]">Score: {score}</span>
                </div>

                <div className="text-center py-5 px-4 bg-[#F9F2EA]/60 rounded-[16px] border border-[#53542F]/15 space-y-2">
                  {currentQuestion.direction === "en-to-ar" ? (
                    <>
                      <div className="text-[11px] uppercase tracking-wider font-semibold text-[#5E3B28]">
                        Choose the matching Arabic word
                      </div>
                      <div className="font-serif-mint text-2xl sm:text-3xl text-[#000000]">
                        {currentQuestion.target.englishMeaning}
                      </div>
                      <div className="text-mint-sm text-[#5E3B28]">
                        {currentQuestion.target.hinglishMeaning}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="font-arabic text-4xl sm:text-5xl text-[#53542F] font-bold" dir="rtl">
                        {currentQuestion.target.arabic}
                      </div>
                      <div className="text-mint-sm font-semibold text-[#5E3B28]">
                        {currentQuestion.target.transliteration}
                      </div>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt) => {
                    const isAnswered = selectedRank !== null;
                    const isCorrect = opt.rank === currentQuestion.target.rank;
                    const isChosen = opt.rank === selectedRank;

                    let cardStyle =
                      "bg-[#FFFFFF] border-[#53542F]/20 hover:border-[#53542F] hover:bg-[#F9F2EA]/50 text-[#000000]";
                    if (isAnswered) {
                      if (isCorrect) {
                        cardStyle = "bg-[#53542F] border-[#53542F] text-[#F9F2EA]";
                      } else if (isChosen) {
                        cardStyle = "bg-[#5E3B28]/15 border-[#5E3B28] text-[#5E3B28]";
                      } else {
                        cardStyle = "bg-[#F9F2EA]/30 border-[#53542F]/10 text-[#000000]/50";
                      }
                    }

                    return (
                      <button
                        key={opt.rank}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectQuizOption(opt.rank)}
                        className={`text-left rounded-[14px] border p-4 transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
                      >
                        {currentQuestion.direction === "en-to-ar" ? (
                          <div className="grid grid-cols-2 items-center gap-2">
                            <span className="text-mint-sm font-semibold min-w-0 break-words">
                              {opt.transliteration}
                            </span>
                            <span className="font-arabic text-2xl font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                              {opt.arabic}
                            </span>
                          </div>
                        ) : currentQuestion.direction === "ar-to-ur" ? (
                          <>
                            <div className="font-semibold text-mint-sm">{opt.hinglishMeaning}</div>
                            <div className="text-mint-xs opacity-80 mt-0.5">{opt.englishMeaning}</div>
                          </>
                        ) : (
                          <>
                            <div className="font-semibold text-mint-sm">{opt.englishMeaning}</div>
                            <div className="text-mint-xs opacity-80 mt-0.5">{opt.hinglishMeaning}</div>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedRank !== null && (
                  <div className="rounded-[12px] bg-[#F9F2EA] border border-[#53542F]/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 text-mint-xs text-[#5E3B28]">
                      <div className="font-semibold text-[#53542F]">
                        {selectedRank === currentQuestion.target.rank ? "✓ Correct!" : "✗ Added to Revision Queue"}
                      </div>
                      <p>
                        {isUrdu
                          ? currentQuestion.target.memoryTipHinglish
                          : currentQuestion.target.memoryTipEnglish}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuizQuestion}
                      className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-sm font-semibold px-5 py-2 cursor-pointer shrink-0"
                    >
                      {quizIdx + 1 >= quizQuestions.length ? "See Results →" : "Next Question →"}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </>
      )}
    </div>
  );
}
