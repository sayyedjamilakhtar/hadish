"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { VocabCategory, VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import { VOCAB_TARGET_TOTAL } from "@/lib/vocabs";
import VocabWordCard from "./VocabWordCard";

interface VocabsHubClientProps {
  categories: VocabCategory[];
  words: VocabWord[];
}

type StatusFilter = "all" | "to-learn" | "learned" | "revision" | "bookmarked";
type PosFilter = "all" | "particle" | "noun" | "verb";
type SortOption = "rank" | "frequency" | "alphabetical";

export default function VocabsHubClient({
  categories,
  words,
}: VocabsHubClientProps) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    hydrated,
    learnedSet,
    learnedCount,
    revisionRanks,
    bookmarkSet,
    streaks,
    toggleLearned,
    toggleBookmark,
  } = useWordbookStore();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [posFilter, setPosFilter] = useState<PosFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("rank");
  const [showBothLanguages, setShowBothLanguages] = useState(true);
  const [visibleLimit, setVisibleLimit] = useState<number>(60);

  const categoryMap = useMemo(() => {
    const map = new Map<string, VocabCategory>();
    for (const c of categories) map.set(c.slug, c);
    return map;
  }, [categories]);

  const wordMap = useMemo(() => {
    const map = new Map<number, VocabWord>();
    for (const w of words) map.set(w.rank, w);
    return map;
  }, [words]);

  const todaysPreviewWords = useMemo(() => {
    const goal = state.settings.dailyGoal || 5;
    return words.filter((w) => !learnedSet.has(w.rank)).slice(0, goal);
  }, [words, learnedSet, state.settings.dailyGoal]);

  const recentlyLearnedWords = useMemo(() => {
    return Object.entries(state.progressByRank)
      .filter(([, p]) => p.status === "learned" && p.lastReviewedAt)
      .sort(
        ([, a], [, b]) =>
          new Date(b.lastReviewedAt!).getTime() -
          new Date(a.lastReviewedAt!).getTime()
      )
      .slice(0, 5)
      .map(([rankStr]) => wordMap.get(Number(rankStr)))
      .filter((w): w is VocabWord => Boolean(w));
  }, [state.progressByRank, wordMap]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = words.filter((word) => {
      const progress = state.progressByRank[word.rank];
      const isLearned = learnedSet.has(word.rank);
      const isRevision =
        progress?.status === "revision" || revisionRanks.includes(word.rank);
      const isBookmarked = bookmarkSet.has(word.rank);

      if (statusFilter === "to-learn" && isLearned) return false;
      if (statusFilter === "learned" && !isLearned) return false;
      if (statusFilter === "revision" && !isRevision) return false;
      if (statusFilter === "bookmarked" && !isBookmarked) return false;

      if (posFilter !== "all" && word.pos !== posFilter) return false;
      if (selectedCategory !== "all" && word.categorySlug !== selectedCategory) {
        return false;
      }

      if (!q) return true;
      return (
        word.arabic.includes(q) ||
        word.transliteration.toLowerCase().includes(q) ||
        word.englishMeaning.toLowerCase().includes(q) ||
        word.hinglishMeaning.toLowerCase().includes(q) ||
        (word.root && word.root.includes(q)) ||
        word.exampleRef.toLowerCase().includes(q) ||
        String(word.rank) === q
      );
    });

    const sorted = [...list];
    if (sortBy === "frequency") {
      sorted.sort((a, b) => b.frequency - a.frequency);
    } else if (sortBy === "alphabetical") {
      sorted.sort((a, b) => a.transliteration.localeCompare(b.transliteration));
    } else {
      sorted.sort((a, b) => a.rank - b.rank);
    }
    return sorted;
  }, [
    words,
    search,
    statusFilter,
    posFilter,
    selectedCategory,
    sortBy,
    state.progressByRank,
    learnedSet,
    revisionRanks,
    bookmarkSet,
  ]);

  const starterPercent =
    words.length > 0 ? Math.round((learnedCount / words.length) * 100) : 0;
  const totalBookPercent = Math.round((learnedCount / VOCAB_TARGET_TOTAL) * 100);
  const dailyGoal = state.settings.dailyGoal || 5;
  const estimatedMinutes = Math.max(3, Math.ceil(dailyGoal * 1.2));

  return (
    <div className="space-y-8">
      {/* HERO: THE QURANIC WORDBOOK */}
      <section className="islamic-book-frame rounded-[20px] p-5 sm:p-8 shadow-[rgba(0,0,0,0.06)_0px_2px_6px_0px]">
        <div className="islamic-geometric-band rounded-[12px] px-4 py-2 mb-5 flex flex-wrap items-center justify-between gap-2 text-mint-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#53542F]">
            The Quranic Wordbook • 600-Word Edition
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#FFFFFF] border border-[#B89352]/40 px-2.5 py-0.5 text-[#5E3B28] font-medium">
            {isUrdu
              ? `Complete Edition: ${words.length} / ${VOCAB_TARGET_TOTAL} Tasdeeq Shuda Alfaaz`
              : `Complete Edition: ${words.length} / ${VOCAB_TARGET_TOTAL} Verified Words`}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div className="space-y-3">
            <p className="text-mint-xs font-semibold uppercase tracking-[0.12em] text-[#6C6E3D]">
              600 Words. A Deeper Connection With the Quran.
            </p>
            <h1 className="font-serif-mint text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-[#000000]">
              {isUrdu
                ? "Quran Samajhne Ka Safar"
                : "Your Journey to Understanding the Quran"}
            </h1>
            <p className="text-mint-sm sm:text-mint-base text-[#5E3B28] leading-relaxed max-w-2xl">
              {isUrdu
                ? "Quran-e-Kareem mein baar-baar aane wale aham alfaaz ko khoobsurat editorial kitaab ki tarah padhein, Roman Urdu aur English meanings samjhein, aur spaced revision ke saath yaad rakhein."
                : "Learn the words that appear throughout the Quran, one beautiful lesson at a time — combining verified Arabic roots, English and Roman Urdu meanings, real Ayah examples, and calm spaced revision."}
            </p>

            {/* Primary Hero CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <Link
                href="/quranic-vocabs/book"
                className="inline-flex items-center gap-2 rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-5 py-2.5 text-mint-sm font-semibold transition-colors shadow-2xs"
              >
                <span>
                  {hydrated && state.lastReaderPageIndex > 0
                    ? isUrdu
                      ? `Kitaab Jaari Rakhein (Safha ${state.lastReaderPageIndex + 1})`
                      : `Continue Reading (Page ${state.lastReaderPageIndex + 1})`
                    : isUrdu
                    ? "Digital Kitaab Padhein"
                    : "Read the Book"}
                </span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link
                href="/quranic-vocabs/daily"
                className="inline-flex items-center gap-2 rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F]/10 text-[#5E3B28] border border-[#53542F]/25 px-4 py-2.5 text-mint-sm font-semibold transition-colors"
              >
                <span>
                  {isUrdu ? "Aaj Ka Sabak Shuru Karein" : "Start Today's Lesson"}
                </span>
              </Link>

              <Link
                href="/quranic-vocabs/flashcards"
                className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#FFFFFF] hover:bg-[#F9F2EA] text-[#53542F] border border-[#53542F]/20 px-4 py-2.5 text-mint-sm font-medium transition-colors"
              >
                <span>{isUrdu ? "Flashcards & Quiz" : "Flashcards & Quiz"}</span>
              </Link>
            </div>
          </div>

          {/* Right Summary Metrics Card */}
          <div className="rounded-[16px] bg-[#F9F2EA]/75 border border-[#53542F]/20 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/15 p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#5E3B28]/80 font-semibold">
                  {isUrdu ? "Learning Streak" : "Learning Streak"}
                </p>
                <p className="mt-1 font-serif-mint text-2xl text-[#53542F] tabular-nums">
                  {streaks.currentStreak}{" "}
                  <span className="text-mint-xs font-sans text-[#5E3B28]">
                    {streaks.currentStreak === 1 ? "day" : "days"}
                  </span>
                </p>
              </div>

              <div className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/15 p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#5E3B28]/80 font-semibold">
                  {isUrdu ? "Words Learned" : "Words Learned"}
                </p>
                <p className="mt-1 font-serif-mint text-2xl text-[#53542F] tabular-nums">
                  {learnedCount}
                  <span className="text-mint-xs font-sans text-[#5E3B28]">
                    {" "}
                    / {words.length}
                  </span>
                </p>
              </div>

              <div className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/15 p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#5E3B28]/80 font-semibold">
                  {isUrdu ? "Baqi Alfaaz" : "Words Remaining"}
                </p>
                <p className="mt-1 font-serif-mint text-2xl text-[#000000] tabular-nums">
                  {Math.max(0, words.length - learnedCount)}
                </p>
              </div>

              <Link
                href="/quranic-vocabs/revision"
                className="rounded-[12px] bg-[#FFFFFF] border border-[#B89352]/40 hover:border-[#53542F] p-3 transition-colors"
              >
                <p className="text-[11px] uppercase tracking-wider text-[#5E3B28]/80 font-semibold">
                  {isUrdu ? "Revision Due" : "Revision Due"}
                </p>
                <p className="mt-1 font-serif-mint text-2xl text-[#5E3B28] tabular-nums">
                  {revisionRanks.length}
                </p>
              </Link>
            </div>

            {/* 600-Word Progress Bar */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-mint-xs text-[#5E3B28]">
                <span>
                  {isUrdu
                    ? `600-Word Mastery (${starterPercent}%)`
                    : `Overall Completion (${starterPercent}%)`}
                </span>
                <span className="tabular-nums font-semibold">
                  {learnedCount}/{words.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#FFFFFF] border border-[#53542F]/15 overflow-hidden">
                <div
                  className="h-full bg-[#53542F] transition-all duration-300"
                  style={{ width: `${starterPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-[#5E3B28]/80">
                {isUrdu
                  ? `${categories.length} Aasaan Chapters • Poore ${words.length} Corpus-Verified Alfaaz (#1 se #${words.length} tarteeb mein).`
                  : `${categories.length} Progressive Chapters • All ${words.length} Corpus-Verified Words in Easy Learning Order.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S LEARNING CARD & QUICK-NAV STRIP */}
      <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        {/* Today's Learning Card */}
        <div className="rounded-[16px] bg-[#F9F2EA]/75 border border-[#53542F]/20 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-[999px] bg-[#53542F] text-[#F9F2EA] px-2.5 py-0.5 text-[11px] font-semibold">
                {isUrdu ? "Aaj Ka Sabak" : "Today's Learning Goal"}
              </span>
              <span className="text-mint-xs text-[#5E3B28] font-medium tabular-nums">
                {streaks.todayCount} / {dailyGoal}{" "}
                {isUrdu ? "aaj complete" : "reviewed today"} &middot; ~
                {estimatedMinutes} min
              </span>
            </div>

            <h2 className="font-serif-mint text-xl sm:text-2xl text-[#000000]">
              {todaysPreviewWords.length > 0
                ? isUrdu
                  ? `Aaj ke ${todaysPreviewWords.length} Naye Alfaaz`
                  : `${todaysPreviewWords.length} New Words Waiting Today`
                : isUrdu
                ? `Aapne sabhi ${words.length} alfaaz yaad kar liye hain!`
                : `You have learned all ${words.length} Quranic words!`}
            </h2>

            {todaysPreviewWords.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {todaysPreviewWords.map((w) => (
                  <Link
                    key={w.rank}
                    href={`/quranic-vocabs/word/${w.rank}`}
                    className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FFFFFF] border border-[#53542F]/15 hover:border-[#53542F] px-2.5 py-1 text-mint-xs text-[#000000] transition-colors"
                  >
                    <span className="font-arabic text-base font-bold text-[#53542F]" dir="rtl">
                      {w.arabic}
                    </span>
                    <span className="text-[#5E3B28]">{w.transliteration}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-mint-sm text-[#5E3B28]">
                {isUrdu
                  ? "Ab aap Revision Queue ya Flashcards se apni yaad-daasht mazboot kar sakte hain."
                  : "Keep your memory sharp with Spaced Revision or mixed Flashcard drills."}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href="/quranic-vocabs/daily"
              className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-4 py-2 text-mint-xs font-semibold transition-colors"
            >
              <span>
                {isUrdu ? "Daily Session Shuru Karein →" : "Start Learning →"}
              </span>
            </Link>
            <Link
              href="/quranic-vocabs/progress"
              className="inline-flex items-center rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 hover:border-[#53542F] text-[#5E3B28] px-3.5 py-2 text-mint-xs font-medium transition-colors"
            >
              {isUrdu ? "Daily Goal Badlein" : "Change Goal & Settings"}
            </Link>
          </div>
        </div>

        {/* Wordbook Study Tools Navigation Strip */}
        <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div>
            <h2 className="font-serif-mint text-lg sm:text-xl text-[#000000]">
              {isUrdu ? "Wordbook Sections" : "Wordbook Study Modes"}
            </h2>
            <p className="text-mint-xs text-[#5E3B28] mt-0.5">
              {isUrdu
                ? "Apne mutabiq padhne aur revise karne ka tareeqa chunein."
                : "Switch seamlessly between reading, recalling, revising, and tracking."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <Link
              href="/quranic-vocabs/book"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-2.5 text-mint-xs font-semibold text-[#53542F] transition-colors"
            >
              Read the Book
            </Link>
            <Link
              href="/quranic-vocabs/daily"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-2.5 text-mint-xs font-semibold text-[#53542F] transition-colors"
            >
              Daily Lesson
            </Link>
            <Link
              href="/quranic-vocabs/flashcards"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-2.5 text-mint-xs font-semibold text-[#53542F] transition-colors"
            >
              Flashcards & Quiz
            </Link>
            <Link
              href="/quranic-vocabs/revision"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#B89352]/40 px-3 py-2.5 text-mint-xs font-semibold text-[#5E3B28] transition-colors flex items-center justify-between"
            >
              <span>Revision</span>
              <span className="rounded-full bg-[#B89352]/20 px-1.5 py-0.2 text-[10px] tabular-nums">
                {revisionRanks.length}
              </span>
            </Link>
            <Link
              href="/quranic-vocabs/bookmarks"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-2.5 text-mint-xs font-semibold text-[#5E3B28] transition-colors flex items-center justify-between"
            >
              <span>Bookmarks</span>
              <span className="rounded-full bg-[#FFFFFF] px-1.5 py-0.2 text-[10px] tabular-nums">
                {state.bookmarks.length}
              </span>
            </Link>
            <Link
              href="/quranic-vocabs/progress"
              className="rounded-[12px] bg-[#F9F2EA]/75 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-2.5 text-mint-xs font-semibold text-[#5E3B28] transition-colors"
            >
              Progress & 600 Grid
            </Link>
            <Link
              href="/quranic-vocabs/print"
              className="col-span-2 sm:col-span-3 rounded-[12px] bg-[#FFFFFF] hover:bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-2 text-mint-xs font-medium text-[#53542F] text-center transition-colors"
            >
              {isUrdu
                ? "Printable Vocabulary Book (PDF Ready)"
                : "Open Printable Vocabulary Book (Save as PDF)"}
            </Link>
          </div>
        </div>
      </section>

      {/* RECENTLY LEARNED STRIP (when available) */}
      {recentlyLearnedWords.length > 0 && (
        <section className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-serif-mint text-base sm:text-lg text-[#000000]">
              {isUrdu ? "Haal Hi Mein Yaad Kiye Gaye Alfaaz" : "Recently Learned Words"}
            </h2>
            <Link
              href="/quranic-vocabs/progress"
              className="text-mint-xs font-semibold text-[#53542F] hover:underline"
            >
              {isUrdu ? "Mukammal Record →" : "View Full Progress →"}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentlyLearnedWords.map((w) => (
              <Link
                key={w.rank}
                href={`/quranic-vocabs/word/${w.rank}`}
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#F9F2EA]/70 hover:bg-[#F9F2EA] border border-[#53542F]/15 px-3 py-1.5 text-mint-xs transition-colors"
              >
                <span className="font-arabic text-base font-bold text-[#53542F]" dir="rtl">
                  {w.arabic}
                </span>
                <span className="font-semibold text-[#000000]">{w.transliteration}</span>
                <span className="text-[#5E3B28]">
                  — {isUrdu ? w.hinglishMeaning : w.englishMeaning}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* THEMATIC CHAPTERS (CATEGORIES 1–12) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif-mint text-2xl sm:text-[1.75rem] text-[#000000]">
              {isUrdu
                ? `Aasaan Seekhne ki Tarteeb — Chapters (1–${categories.length})`
                : `Easy Learning Order — Chapters (1–${categories.length})`}
            </h2>
            <p className="text-mint-sm text-[#5E3B28]">
              {isUrdu
                ? `Poore ${words.length} alfaaz 12 aasaan chapters mein. Har chapter mein sabse zyada repeat hone wale alfaaz pehle rakhe gaye hain.`
                : `All ${words.length} words arranged in progressive beginner order across ${categories.length} chapters, highest-frequency words first inside each chapter.`}
            </p>
          </div>
          <Link
            href="/quranic-vocabs/book"
            className="text-mint-xs font-semibold text-[#53542F] hover:underline"
          >
            {isUrdu ? "Book Mode mein padhein →" : "Open in Book Reader →"}
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((cat) => {
            const catWords = words.filter((w) => w.categorySlug === cat.slug);
            const catLearned = catWords.filter((w) => learnedSet.has(w.rank)).length;
            const catPct =
              catWords.length > 0
                ? Math.round((catLearned / catWords.length) * 100)
                : 0;

            return (
              <Link
                key={cat.slug}
                href={`/quranic-vocabs/${cat.slug}`}
                className="group rounded-[16px] bg-[#FFFFFF] hover:bg-[#F9F2EA]/70 border border-[#53542F]/15 hover:border-[#53542F]/45 p-4 transition-all flex flex-col justify-between gap-3 shadow-[rgba(0,0,0,0.04)_0px_1px_2px_0px]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-mint-xs">
                    <span className="inline-flex items-center rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/15 px-2 py-0.5 font-semibold text-[#53542F] tabular-nums">
                      Ch. {cat.num}
                    </span>
                    <span className="text-[#5E3B28]/80 tabular-nums">
                      {catWords.length} words
                    </span>
                  </div>
                  <h3 className="font-serif-mint text-lg text-[#000000] group-hover:text-[#53542F] leading-snug transition-colors">
                    {isUrdu ? cat.hinglishTitle : cat.title}
                  </h3>
                  <p className="text-mint-xs text-[#5E3B28]/90 line-clamp-2">
                    {isUrdu ? cat.title : cat.hinglishTitle}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#5E3B28]">
                    <span>
                      {catLearned}/{catWords.length} learned
                    </span>
                    <span className="tabular-nums font-medium">{catPct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F9F2EA] overflow-hidden">
                    <div
                      className="h-full bg-[#53542F] transition-all"
                      style={{ width: `${catPct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ALL 600 WORDS EXPLORER */}
      <section id="explorer" className="space-y-4 scroll-mt-20">
        <div className="rounded-[16px] bg-[#F9F2EA]/70 border border-[#53542F]/15 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif-mint text-2xl text-[#000000]">
                {isUrdu
                  ? `Tamam ${words.length} Quranic Alfaaz Explore Karein`
                  : `Explore All ${words.length} Quranic Words`}
              </h2>
              <p className="text-mint-xs text-[#5E3B28]">
                {isUrdu
                  ? "Kisi bhi lafz ke number ya Arabic par click karke uska mukammal Word Detail safha kholein."
                  : "Search by Arabic, transliteration, English, Roman Urdu, root, or Ayah reference."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowBothLanguages((v) => !v)}
              aria-pressed={showBothLanguages}
              className={`rounded-[999px] px-3.5 py-1.5 text-mint-xs font-semibold border transition-colors cursor-pointer ${
                showBothLanguages
                  ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/20"
              }`}
            >
              {showBothLanguages
                ? "Showing EN + Hinglish"
                : "Show Single Language"}
            </button>
          </div>

          {/* Search & Selectors */}
          <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isUrdu
                  ? "Search karein (e.g. Rabb, Allah, ر ب ب, Qul, #5)..."
                  : "Search Arabic, transliteration, meaning, root, #rank..."
              }
              aria-label="Search Quranic vocabulary"
              className="w-full rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/20 px-3.5 py-2 text-mint-sm text-[#000000] placeholder:text-[#5E3B28]/60 focus:outline-2 focus:outline-[#53542F]"
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by chapter"
              className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/20 px-3 py-2 text-mint-sm text-[#000000]"
            >
              <option value="all">
                {isUrdu
                  ? `Sabhi Chapters (1–${categories.length})`
                  : `All Chapters (1–${categories.length})`}
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.num}. {isUrdu ? c.hinglishTitle : c.title}
                </option>
              ))}
            </select>

            <select
              value={posFilter}
              onChange={(e) => setPosFilter(e.target.value as PosFilter)}
              aria-label="Filter by part of speech"
              className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/20 px-3 py-2 text-mint-sm text-[#000000]"
            >
              <option value="all">
                {isUrdu ? "Sabhi Aqsam (POS)" : "All Categories (POS)"}
              </option>
              <option value="particle">
                {isUrdu ? "Harf / Zameer (Particle)" : "Particle"}
              </option>
              <option value="noun">{isUrdu ? "Ism (Noun)" : "Noun"}</option>
              <option value="verb">{isUrdu ? "Fe'l (Verb)" : "Verb"}</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort vocabulary"
              className="rounded-[12px] bg-[#FFFFFF] border border-[#53542F]/20 px-3 py-2 text-mint-sm text-[#000000]"
            >
              <option value="rank">
                {isUrdu
                  ? `Sort: Easy Learning Order (#1–#${words.length})`
                  : `Sort: Learning Order (#1–#${words.length})`}
              </option>
              <option value="frequency">
                {isUrdu ? "Sort: Sabse Zyada Repeat" : "Sort: Highest Frequency"}
              </option>
              <option value="alphabetical">
                {isUrdu ? "Sort: A–Z Transliteration" : "Sort: A–Z Transliteration"}
              </option>
            </select>
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Word learning status">
              {(
                [
                  { id: "all", label: isUrdu ? "Sabhi" : "All" },
                  { id: "to-learn", label: isUrdu ? "Naye Alfaaz" : "To Learn" },
                  { id: "learned", label: isUrdu ? "Yaad Shuda" : "Learned" },
                  {
                    id: "revision",
                    label: isUrdu
                      ? `Revision (${revisionRanks.length})`
                      : `Needs Revision (${revisionRanks.length})`,
                  },
                  {
                    id: "bookmarked",
                    label: isUrdu
                      ? `Bookmarked (${state.bookmarks.length})`
                      : `Bookmarked (${state.bookmarks.length})`,
                  },
                ] as { id: StatusFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-[999px] px-3 py-1 text-mint-xs font-semibold border transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                      : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/15 hover:border-[#53542F]/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-mint-xs text-[#5E3B28] tabular-nums">
              {filteredWords.length} {isUrdu ? "alfaaz nazar aa rahe hain" : "words shown"}
            </span>
          </div>
        </div>

        {/* Word List */}
        {filteredWords.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-8 text-center space-y-2">
            <p className="font-serif-mint text-xl text-[#000000]">
              {isUrdu ? "Koi lafz nahi mila" : "No matching words found"}
            </p>
            <p className="text-mint-sm text-[#5E3B28]">
              {isUrdu
                ? "Apna search ya filter reset karke dubara koshish karein."
                : "Try clearing your search query or switching status filters."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
                setPosFilter("all");
                setSelectedCategory("all");
              }}
              className="mt-2 inline-flex rounded-[999px] bg-[#53542F] text-[#F9F2EA] px-4 py-1.5 text-mint-xs font-semibold cursor-pointer"
            >
              {isUrdu ? "Filters Reset Karein" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredWords.slice(0, visibleLimit).map((word) => {
              const cat = categoryMap.get(word.categorySlug);
              return (
                <VocabWordCard
                  key={word.rank}
                  word={word}
                  isUrdu={isUrdu}
                  showBothLanguages={showBothLanguages}
                  isMemorized={learnedSet.has(word.rank)}
                  status={state.progressByRank[word.rank]?.status}
                  isBookmarked={bookmarkSet.has(word.rank)}
                  onToggleMemorized={toggleLearned}
                  onToggleBookmark={toggleBookmark}
                  categoryTitle={
                    cat ? (isUrdu ? cat.hinglishTitle : cat.title) : undefined
                  }
                />
              );
            })}

            {filteredWords.length > visibleLimit && (
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + 60)}
                  className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] px-6 py-2.5 text-mint-sm font-semibold cursor-pointer transition-colors"
                >
                  {isUrdu
                    ? `Agle 60 Alfaaz Dikhayein (${visibleLimit} / ${filteredWords.length})`
                    : `Load Next 60 Words (${visibleLimit} / ${filteredWords.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredWords.length)}
                  className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F]/10 text-[#5E3B28] border border-[#53542F]/25 px-5 py-2.5 text-mint-sm font-semibold cursor-pointer transition-colors"
                >
                  {isUrdu
                    ? `Sabhi ${filteredWords.length} Dikhayein`
                    : `Show All ${filteredWords.length}`}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
