"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { VocabCategory, VocabWord } from "@/types";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";
import ArabicSpeakButton from "./ArabicSpeakButton";

interface VocabBookReaderClientProps {
  categories: VocabCategory[];
  words: VocabWord[];
}

type BookPageDescriptor =
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "cover" }
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "part1-intro" }
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "part1-roots" }
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "part2-chapter"; category: VocabCategory }
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "part3-practice" }
  | { id: string; part: string; labelUrdu: string; labelEnglish: string; type: "part4-grammar" };

export default function VocabBookReaderClient({
  categories,
  words,
}: VocabBookReaderClientProps) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    hydrated,
    learnedSet,
    bookmarkSet,
    toggleLearned,
    toggleBookmark,
    toggleBookPageBookmark,
    toggleHighlightedRank,
    setLastReaderPageIndex,
    updateSettings,
  } = useWordbookStore();

  const pages: BookPageDescriptor[] = useMemo(() => {
    const list: BookPageDescriptor[] = [
      {
        id: "cover",
        part: "Cover",
        labelUrdu: "Kitab ka Cover — The Quranic Wordbook",
        labelEnglish: "Book Cover — The Quranic Wordbook",
        type: "cover",
      },
      {
        id: "part1-intro",
        part: "Part I",
        labelUrdu: "Part I: Ta'aruf aur Tareeqa-e-Istemaal",
        labelEnglish: "Part I: Introduction & Methodology",
        type: "part1-intro",
      },
      {
        id: "part1-roots",
        part: "Part I",
        labelUrdu: "Part I: Arabic Roots (Madda) aur Revision",
        labelEnglish: "Part I: Understanding Arabic Roots & Spaced Review",
        type: "part1-roots",
      },
      ...categories.map((cat) => ({
        id: `chapter-${cat.slug}`,
        part: "Part II",
        labelUrdu: `Chapter ${cat.num}: ${cat.hinglishTitle}`,
        labelEnglish: `Chapter ${cat.num}: ${cat.title}`,
        type: "part2-chapter" as const,
        category: cat,
      })),
      {
        id: "part3-practice",
        part: "Part III",
        labelUrdu: "Part III: Mashq aur Revision Guide",
        labelEnglish: "Part III: Practice & Revision Exercises",
        type: "part3-practice",
      },
      {
        id: "part4-grammar",
        part: "Part IV",
        labelUrdu: "Part IV: Grammar aur Milte-Julte Alfaaz",
        labelEnglish: "Part IV: Grammar Reference & Frequently Confused Words",
        type: "part4-grammar",
      },
    ];
    return list;
  }, [categories]);

  const [pageIdx, setPageIdx] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [bookSearch, setBookSearch] = useState("");
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<number, number>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const readerContainerRef = useRef<HTMLDivElement>(null);
  const restoredOnce = useRef(false);

  // Resume saved page position cleanly after hydration
  useEffect(() => {
    if (!hydrated || restoredOnce.current) return;
    restoredOnce.current = true;
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get("page");
    if (pageParam) {
      const idx = pages.findIndex((p) => p.id === pageParam);
      if (idx >= 0) {
        setPageIdx(idx);
        return;
      }
    }
    if (state.lastReaderPageIndex > 0 && state.lastReaderPageIndex < pages.length) {
      setPageIdx(state.lastReaderPageIndex);
    }
  }, [hydrated, pages, state.lastReaderPageIndex]);

  const goToPage = (idx: number) => {
    const clamped = Math.max(0, Math.min(pages.length - 1, idx));
    setPageIdx(clamped);
    setLastReaderPageIndex(clamped);
    setTocOpen(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") {
        goToPage(pageIdx + 1);
      } else if (e.key === "ArrowLeft") {
        goToPage(pageIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && readerContainerRef.current) {
        await readerContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen(false);
    }
  };

  const currentPage = pages[pageIdx] ?? pages[0];
  const isPageBookmarked = state.bookPageBookmarks.includes(currentPage.id);
  const readingPct = Math.round(((pageIdx + 1) / pages.length) * 100);

  const searchResults = useMemo(() => {
    const q = bookSearch.trim().toLowerCase();
    if (!q) return [];
    return words
      .filter(
        (w) =>
          w.arabic.includes(bookSearch.trim()) ||
          w.transliteration.toLowerCase().includes(q) ||
          w.englishMeaning.toLowerCase().includes(q) ||
          w.hinglishMeaning.toLowerCase().includes(q)
      )
      .slice(0, 6)
      .map((w) => {
        const targetIdx = pages.findIndex((p) => p.id === `chapter-${w.categorySlug}`);
        return { word: w, pageIndex: targetIdx >= 0 ? targetIdx : 3 };
      });
  }, [bookSearch, words, pages]);

  const arabicSizeClass =
    state.settings.arabicFontScale === "xl"
      ? "text-4xl sm:text-5xl"
      : state.settings.arabicFontScale === "md"
      ? "text-2xl sm:text-3xl"
      : "text-3xl sm:text-4xl";

  const surfaceThemeClass =
    state.settings.readerTheme === "night"
      ? "bg-[#1D1F14] text-[#F9F2EA] border-[#6C6E3D]"
      : state.settings.readerTheme === "light"
      ? "bg-[#FFFFFF] text-[#000000] border-[#53542F]/25"
      : "bg-[#F9F2EA]/75 text-[#000000] border-[#53542F]/25";

  const isNight = state.settings.readerTheme === "night";

  return (
    <div ref={readerContainerRef} className={`space-y-4 max-w-5xl mx-auto ${isNight ? "p-2 sm:p-4 bg-[#14160E] rounded-[24px]" : ""}`}>
      {/* Breadcrumb */}
      <nav
        className={`flex flex-wrap items-center gap-2 text-mint-sm ${
          isNight ? "text-[#F9F2EA]/80" : "text-[#5E3B28]"
        }`}
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-[#B99A5B] transition-colors px-1">
          Home
        </Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#B99A5B] transition-colors px-1">
          Quranic Vocabs
        </Link>
        <span>/</span>
        <span className="font-semibold">
          {isUrdu ? "Digital Book Reader" : "Read the Book"}
        </span>
      </nav>

      {/* Top Reader Controls Toolbar */}
      <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/20 p-3.5 sm:p-4 space-y-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTocOpen((prev) => !prev)}
              className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-xs font-semibold px-3.5 py-1.5 cursor-pointer transition-colors"
            >
              ☰ {isUrdu ? "Table of Contents" : "Chapters"} ({pageIdx + 1}/{pages.length})
            </button>

            <button
              type="button"
              onClick={() => toggleBookPageBookmark(currentPage.id)}
              aria-pressed={isPageBookmarked}
              className={`rounded-[999px] px-3 py-1.5 text-mint-xs font-semibold border cursor-pointer transition-colors ${
                isPageBookmarked
                  ? "bg-[#B89352]/25 border-[#B89352] text-[#5E3B28]"
                  : "bg-[#F9F2EA] border-[#53542F]/20 text-[#5E3B28]"
              }`}
            >
              {isPageBookmarked
                ? isUrdu
                  ? "★ Page Bookmarked"
                  : "★ Bookmarked"
                : isUrdu
                ? "☆ Bookmark Page"
                : "☆ Bookmark"}
            </button>
          </div>

          {/* Font Size, Theme & Fullscreen */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center bg-[#F9F2EA] p-0.5 rounded-[999px] border border-[#53542F]/15 text-[11px]">
              {(["md", "lg", "xl"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => updateSettings({ arabicFontScale: sz })}
                  className={`px-2 py-1 rounded-[999px] font-semibold cursor-pointer ${
                    state.settings.arabicFontScale === sz
                      ? "bg-[#53542F] text-[#F9F2EA]"
                      : "text-[#5E3B28]"
                  }`}
                >
                  {sz === "md" ? "A-" : sz === "lg" ? "A" : "A+"}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center bg-[#F9F2EA] p-0.5 rounded-[999px] border border-[#53542F]/15 text-[11px]">
              {(["cream", "light", "night"] as const).map((th) => (
                <button
                  key={th}
                  type="button"
                  onClick={() => updateSettings({ readerTheme: th })}
                  className={`px-2.5 py-1 rounded-[999px] font-semibold cursor-pointer ${
                    state.settings.readerTheme === th
                      ? "bg-[#53542F] text-[#F9F2EA]"
                      : "text-[#5E3B28]"
                  }`}
                >
                  {th === "cream" ? "Paper" : th === "light" ? "White" : "Night"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F]/15 text-[#53542F] border border-[#53542F]/20 px-3 py-1 text-[11px] font-semibold cursor-pointer"
            >
              {isFullscreen ? "Exit Fullscreen" : "⛶ Fullscreen"}
            </button>
          </div>
        </div>

        {/* Search inside Book + Reading Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#53542F]/10">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              placeholder={
                isUrdu
                  ? "Kitab ke andar kisi lafz ko talash karein..."
                  : "Search any word inside the book..."
              }
              aria-label="Search inside the book"
              className="w-full bg-[#F9F2EA]/60 focus:bg-[#FFFFFF] border border-[#53542F]/20 focus:border-[#53542F] rounded-[999px] px-3.5 py-1.5 text-mint-xs text-[#000000] focus:outline-none"
            />
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-[#FFFFFF] border border-[#53542F]/25 rounded-[12px] shadow-lg p-1.5 space-y-1">
                {searchResults.map(({ word, pageIndex }) => (
                  <button
                    key={word.rank}
                    type="button"
                    onClick={() => {
                      goToPage(pageIndex);
                      setBookSearch("");
                    }}
                    className="w-full grid grid-cols-2 items-center gap-2 px-3 py-1.5 rounded-[8px] hover:bg-[#F9F2EA] text-left cursor-pointer"
                  >
                    <span className="text-mint-xs text-[#000000] min-w-0 break-words">
                      <strong className="text-[#53542F]">#{word.rank}</strong> {word.transliteration} —{" "}
                      {isUrdu ? word.hinglishMeaning : word.englishMeaning}
                    </span>
                    <span className="font-arabic text-base text-[#53542F] min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                      {word.arabic}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-mint-xs text-[#5E3B28]">
            <span>{isUrdu ? "Book Progress:" : "Book Progress:"}</span>
            <div className="w-24 h-1.5 bg-[#F9F2EA] rounded-[999px] overflow-hidden border border-[#53542F]/15">
              <div className="h-full bg-[#53542F]" style={{ width: `${readingPct}%` }} />
            </div>
            <span className="font-semibold tabular-nums">{readingPct}%</span>
          </div>
        </div>

        {/* Collapsible Table of Contents */}
        {tocOpen && (
          <div className="pt-2 border-t border-[#53542F]/15 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-72 overflow-y-auto mint-scrollbar">
            {pages.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goToPage(idx)}
                className={`text-left px-3 py-2 rounded-[10px] text-mint-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  idx === pageIdx
                    ? "bg-[#53542F] text-[#F9F2EA] font-semibold"
                    : "bg-[#F9F2EA]/70 hover:bg-[#F9F2EA] text-[#5E3B28]"
                }`}
              >
                <span className="truncate">
                  {idx + 1}. {isUrdu ? p.labelUrdu : p.labelEnglish}
                </span>
                {state.bookPageBookmarks.includes(p.id) && <span>★</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BOOK PAGE CANVAS */}
      <article className={`rounded-[24px] p-6 sm:p-10 islamic-book-frame ${surfaceThemeClass}`}>
        {/* 1. COVER PAGE */}
        {currentPage.type === "cover" && (
          <div className="py-8 sm:py-14 text-center space-y-6">
            <div className="h-3 w-48 mx-auto rounded-[999px] islamic-geometric-band border border-[#B89352]/40" />
            <div className="font-arabic text-3xl sm:text-4xl text-[#53542F] dark:text-[#F9F2EA] font-bold" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
            <div className="space-y-2">
              <div className="text-mint-xs font-semibold uppercase tracking-[0.2em] text-[#B89352]">
                Hadish Editions &bull; Digital Wordbook
              </div>
              <h1 className="font-serif-mint text-4xl sm:text-6xl font-normal tracking-tight">
                The Quranic Wordbook
              </h1>
              <p className="text-mint-lg text-[#5E3B28] font-medium">
                {isUrdu
                  ? "600 Aham Alfaaz — Quran Samajhne ki Taraf Ek Khoobsurat Qadam"
                  : "600 Words. A Deeper Connection With the Quran."}
              </p>
            </div>

            <div className="max-w-lg mx-auto rounded-[16px] bg-[#FFFFFF]/80 border border-[#B89352]/35 p-5 text-mint-sm text-[#5E3B28] space-y-2">
              <div className="font-semibold text-[#53542F]">
                {isUrdu
                  ? "Complete 600-Word Edition • 12 Aasaan Chapters"
                  : "Complete 600-Word Edition • 12 Guided Chapters"}
              </div>
              <p className="leading-relaxed">
                {isUrdu
                  ? "Yeh ek original taaleemi dijital kitab hai jo Quran ke sabse zyada baar aane wale alfaaz ko Arabic, Transliteration, English aur aasaan Roman Urdu (Hinglish) mein pesh karti hai."
                  : "An original educational digital wordbook presenting high-frequency Quranic Arabic vocabulary with vocalized script, English & Roman Urdu meanings, roots, and Quranic examples."}
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => goToPage(1)}
                className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] font-semibold px-7 py-3 text-mint-base cursor-pointer transition-all shadow-sm"
              >
                {isUrdu ? "Kitab Padhna Shuru Karein →" : "Open Book & Begin Reading →"}
              </button>
            </div>
            <div className="h-3 w-48 mx-auto rounded-[999px] islamic-geometric-band border border-[#B89352]/40" />
          </div>
        )}

        {/* 2. PART I: INTRODUCTION & METHODOLOGY */}
        {currentPage.type === "part1-intro" && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="border-b border-[#B89352]/35 pb-4">
              <span className="text-mint-xs font-semibold uppercase tracking-widest text-[#B89352]">
                Part I &bull; Getting Started
              </span>
              <h2 className="font-serif-mint text-3xl sm:text-4xl mt-1 font-normal">
                {isUrdu
                  ? "Ta'aruf: Yeh Kitab Kaise Madad Karti Hai?"
                  : "Introduction & How to Use This Book"}
              </h2>
            </div>

            <div className="space-y-4 text-mint-base leading-relaxed">
              <p>
                {isUrdu
                  ? "Quran Majeed mein taqreeban 77,400+ alfaaz hain, lekin ek hi buniyadi lafz (jaise فِي, مِنْ, اللَّه, رَبّ, قَالَ) hazaron baar repeat hota hai. Jab aap sabse zyada aane wale alfaaz aur unke roots seekh lete hain, toh Namaz aur Quran padhte waqt aayaton ka matlab khud samajh aane lagta hai."
                  : "While the Quran contains over 77,000 total words, a core group of particles, pronouns, nouns, and verbs repeats hundreds or even thousands of times. Learning these high-frequency entries builds immediate familiarity during Salah and daily recitation."}
              </p>

              <div className="rounded-[16px] bg-[#FFFFFF]/80 border border-[#53542F]/20 p-5 space-y-2">
                <h3 className="font-serif-mint text-xl text-[#53542F]">
                  {isUrdu ? "Frequency aur Dataset ke Baare Mein Sachai" : "Frequency Methodology & Transparency"}
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-mint-sm">
                  <li>
                    {isUrdu
                      ? "Humne surface word forms aur buniyadi Arabic roots (مادّہ) ko alag-alag wazeh kiya hai."
                      : "Entries distinguish between surface word forms, particles/pronouns, and 3-letter Arabic roots."}
                  </li>
                  <li>
                    {isUrdu
                      ? "Is complete edition mein Quranic Arabic Corpus se tasdeeq-shuda poore 600 alfaaz 12 aasaan chapters mein pesh kiye gaye hain."
                      : "This complete edition features all 600 corpus-verified words organized progressively across 12 thematic chapters for smooth, step-by-step learning."}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 3. PART I: ROOTS & REVISION SYSTEM */}
        {currentPage.type === "part1-roots" && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="border-b border-[#B89352]/35 pb-4">
              <span className="text-mint-xs font-semibold uppercase tracking-widest text-[#B89352]">
                Part I &bull; Core Foundations
              </span>
              <h2 className="font-serif-mint text-3xl sm:text-4xl mt-1 font-normal">
                {isUrdu
                  ? "Arabic Roots (3-Letter Madda) aur Spaced Revision"
                  : "Understanding Arabic Roots & Spaced Repetition"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { root: "ر - ح - م", ex: "الرَّحْمَٰن • الرَّحِيم • رَحْمَة", meaning: "Mercy (Reham)" },
                { root: "ع - ل - م", ex: "الْعَلِيم • عِلْم • عَلِمَ", meaning: "Knowledge (Ilm)" },
                { root: "غ - ف - ر", ex: "الْغَفُور • غَفَرَ • اسْتِغْفَار", meaning: "Forgiveness (Maafi)" },
              ].map((item) => (
                <div
                  key={item.root}
                  className="rounded-[14px] bg-[#FFFFFF]/85 border border-[#53542F]/20 p-4 text-center space-y-1.5"
                >
                  <div className="font-arabic text-2xl text-[#53542F] font-bold" dir="rtl">
                    {item.root}
                  </div>
                  <div className="font-arabic text-sm text-[#5E3B28]" dir="rtl">
                    {item.ex}
                  </div>
                  <div className="text-mint-xs font-semibold text-[#000000]">{item.meaning}</div>
                </div>
              ))}
            </div>

            <div className="rounded-[16px] bg-[#FFFFFF]/85 border border-[#53542F]/20 p-5 space-y-2 text-mint-sm">
              <h3 className="font-serif-mint text-xl text-[#53542F]">
                {isUrdu ? "Yaad Rakhne ka Scientific Revision Cycle" : "Spaced Repetition Intervals"}
              </h3>
              <p>
                {isUrdu
                  ? "Ek baar padh kar bhool na jayein — hamara Revision system aapki performance ke hisaab se lafzon ko dobara laata hai:"
                  : "Flashcards and Revision schedule words automatically based on how effortlessly you recall them:"}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-1 font-semibold">Again &rarr; 10 min</span>
                <span className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-1 font-semibold">Difficult &rarr; 1 day</span>
                <span className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-1 font-semibold">Good &rarr; 3 days</span>
                <span className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] px-3 py-1 font-semibold">Easy &rarr; 7 days</span>
              </div>
            </div>
          </div>
        )}

        {/* 4. PART II: CHAPTER VOCABULARY PAGES */}
        {currentPage.type === "part2-chapter" && (
          <div className="space-y-6">
            <div className="border-b border-[#B89352]/35 pb-4 grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-3 sm:gap-4">
              <div className="min-w-0 break-words">
                <span className="text-mint-xs font-semibold uppercase tracking-widest text-[#B89352]">
                  Part II &bull; Chapter {currentPage.category.num}
                </span>
                <h2 className="font-serif-mint text-3xl sm:text-4xl mt-1 font-normal break-words">
                  {isUrdu ? currentPage.category.hinglishTitle : currentPage.category.title}
                </h2>
                <p className={`text-mint-sm mt-1 break-words ${isNight ? "text-[#F9F2EA]/80" : "text-[#5E3B28]"}`}>
                  {isUrdu
                    ? currentPage.category.descriptionHinglish
                    : currentPage.category.descriptionEnglish}
                </p>
              </div>
              <div className="font-arabic text-2xl sm:text-3xl text-[#53542F] font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                {currentPage.category.arabicTitle}
              </div>
            </div>

            <div className="space-y-3">
              {words
                .filter((w) => w.categorySlug === currentPage.category.slug)
                .map((word) => {
                  const isHighlighted = state.highlightedRanks.includes(word.rank);
                  const isLearned = learnedSet.has(word.rank);
                  const isBookmarked = bookmarkSet.has(word.rank);

                  return (
                    <div
                      key={word.rank}
                      className={`rounded-[14px] border p-4 transition-all ${
                        isHighlighted
                          ? "bg-[#FFF7D6] border-[#B89352] text-[#000000]"
                          : isNight
                          ? "bg-[#26291C] border-[#6C6E3D]/50 text-[#F9F2EA]"
                          : "bg-[#FFFFFF] border-[#53542F]/15 text-[#000000]"
                      }`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-4">
                        <div className="sm:order-2 flex sm:flex-col items-center sm:items-end justify-between gap-1.5 min-w-0">
                          <Link
                            href={`/quranic-vocabs/word/${word.rank}`}
                            className={`font-arabic font-bold leading-snug max-w-full min-w-0 break-words sm:text-right ${arabicSizeClass} ${
                              isNight && !isHighlighted ? "text-[#F9F2EA]" : "text-[#53542F]"
                            }`}
                            dir="rtl"
                          >
                            {word.arabic}
                          </Link>
                          <div className="flex flex-wrap items-center justify-end gap-1.5 min-w-0">
                            <span className="text-mint-xs font-semibold opacity-80">
                              {word.transliteration}
                            </span>
                            {word.root && (
                              <span className="text-[11px] px-2 py-0.5 rounded-[999px] bg-[#F9F2EA] text-[#5E3B28]" dir="rtl">
                                {word.root}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="sm:order-1 min-w-0 space-y-1.5 break-words">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-bold bg-[#53542F] text-[#F9F2EA] px-2 py-0.5 rounded-[999px]">
                              #{word.rank}
                            </span>
                            <span className="text-[11px] bg-[#F9F2EA] text-[#5E3B28] px-2 py-0.5 rounded-[999px]">
                              {word.frequency.toLocaleString()}&times;
                            </span>
                            <ArabicSpeakButton
                              arabic={word.arabic}
                              isUrdu={isUrdu}
                              compact
                              wordRank={word.rank}
                            />
                          </div>

                          <div className="font-serif-mint text-xl break-words">
                            {isUrdu ? word.hinglishMeaning : word.englishMeaning}
                          </div>
                          <div className="text-mint-xs opacity-80 break-words">
                            {isUrdu ? word.englishMeaning : word.hinglishMeaning}
                          </div>

                          <div className="pt-1 opacity-90 grid grid-cols-1 sm:grid-cols-2 items-start gap-2 sm:gap-4 text-mint-xs">
                            <div className="min-w-0 break-words leading-relaxed">
                              <strong>{word.exampleRef}:</strong>{" "}
                              {isUrdu ? word.exampleHinglish : word.exampleEnglish}
                            </div>
                            <div className="font-arabic text-base text-right leading-[1.85] min-w-0 w-full break-words" dir="rtl">
                              {word.exampleArabic}
                            </div>
                          </div>

                          {/* Reader Actions */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-2">
                            <button
                              type="button"
                              onClick={() => toggleHighlightedRank(word.rank)}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-[999px] border cursor-pointer ${
                                isHighlighted
                                  ? "bg-[#B89352] text-[#FFFFFF] border-[#B89352]"
                                  : "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20"
                              }`}
                            >
                              {isHighlighted ? "🖍 Highlighted" : "🖍 Highlight"}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleBookmark(word.rank)}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-[999px] border cursor-pointer ${
                                isBookmarked
                                  ? "bg-[#B89352]/25 text-[#5E3B28] border-[#B89352]"
                                  : "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20"
                              }`}
                            >
                              {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleLearned(word.rank)}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-[999px] cursor-pointer ${
                                isLearned
                                  ? "bg-[#53542F] text-[#F9F2EA]"
                                  : "bg-[#F9F2EA] text-[#5E3B28] border border-[#53542F]/20"
                              }`}
                            >
                              {isLearned ? "✓ Learned" : "+ Mark Learned"}
                            </button>
                            <Link
                              href={`/quranic-vocabs/word/${word.rank}`}
                              className="text-[11px] font-semibold text-[#B99A5B] hover:underline px-2 py-1"
                            >
                              Detail →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* 5. PART III: PRACTICE EXERCISES */}
        {currentPage.type === "part3-practice" && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="border-b border-[#B89352]/35 pb-4">
              <span className="text-mint-xs font-semibold uppercase tracking-widest text-[#B89352]">
                Part III &bull; Practice &amp; Revision
              </span>
              <h2 className="font-serif-mint text-3xl sm:text-4xl mt-1 font-normal">
                {isUrdu ? "Book Chapter Check-Up Exercises" : "Quick Self-Check Exercises"}
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "What does «هُمْ» (Hum) mean in Quranic Arabic?",
                  opts: ["We", "They / Them", "You (singular)"],
                  ans: 1,
                },
                {
                  q: "Which word means 'Until / So that' as in Surah Al-Qadr (حَتَّىٰ مَطْلَعِ الْفَجْرِ)?",
                  opts: ["حَتَّىٰ (Ḥattā)", "ثُمَّ (Thumma)", "بَلْ (Bal)"],
                  ans: 0,
                },
                {
                  q: "Notice the difference: «لَمْ» vs «لَنْ»:",
                  opts: [
                    "لَمْ = future never; لَنْ = past did not",
                    "لَمْ = past (did not); لَنْ = future (will never)",
                    "Both mean 'If'",
                  ],
                  ans: 1,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/20 p-4 space-y-2.5 text-[#000000]"
                >
                  <div className="font-semibold text-mint-sm">
                    {idx + 1}. {item.q}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.opts.map((opt, oIdx) => {
                      const picked = exerciseAnswers[idx];
                      const isCorrect = oIdx === item.ans;
                      const style =
                        picked === undefined
                          ? "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20 hover:border-[#53542F]"
                          : isCorrect
                          ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                          : picked === oIdx
                          ? "bg-[#5E3B28]/20 text-[#5E3B28] border-[#5E3B28]"
                          : "bg-[#F9F2EA]/50 text-[#5E3B28]/60 border-[#53542F]/10";
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            setExerciseAnswers((prev) => ({ ...prev, [idx]: oIdx }))
                          }
                          className={`rounded-[999px] border px-3.5 py-1.5 text-mint-xs font-semibold cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/quranic-vocabs/flashcards?tab=quiz"
                className="rounded-[999px] bg-[#53542F] text-[#F9F2EA] text-mint-sm font-semibold px-5 py-2.5"
              >
                {isUrdu ? "Poora Practice Quiz Kholen →" : "Open Full Interactive Quiz →"}
              </Link>
              <Link
                href="/quranic-vocabs/revision"
                className="rounded-[999px] bg-[#FFFFFF] text-[#53542F] border border-[#53542F]/25 text-mint-sm font-semibold px-5 py-2.5"
              >
                {isUrdu ? "Aaj ke Due Revision Alfaaz" : "Go to Revision Queue"}
              </Link>
            </div>
          </div>
        )}

        {/* 6. PART IV: GRAMMAR & CONFUSED WORDS */}
        {currentPage.type === "part4-grammar" && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="border-b border-[#B89352]/35 pb-4">
              <span className="text-mint-xs font-semibold uppercase tracking-widest text-[#B89352]">
                Part IV &bull; Learning Reference
              </span>
              <h2 className="font-serif-mint text-3xl sm:text-4xl mt-1 font-normal">
                {isUrdu
                  ? "Basic Grammar aur Milte-Julte (Confused) Alfaaz"
                  : "Grammar Reference & Frequently Confused Words"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#000000]">
              {[
                {
                  pair: "نُور (Nūr) vs نَار (Nār)",
                  note: isUrdu
                    ? "نُور = Roshni (Light); نَار = Aag (Fire). Ek vowel ka fark hai!"
                    : "Nūr = Light; Nār = Fire. Watch the long vowel ū vs ā!",
                },
                {
                  pair: "إِنَّ (Inna) vs إِنْ (In)",
                  note: isUrdu
                    ? "إِنَّ (shaddah) = Beshak (Indeed); إِنْ = Agar (If)."
                    : "Inna (with shaddah) = Indeed/Surely; In = If (conditional).",
                },
                {
                  pair: "لَمْ (Lam) vs لَنْ (Lan)",
                  note: isUrdu
                    ? "لَمْ = Guzre waqt mein nahi (Did not); لَنْ = Aane wale waqt mein hargiz nahi (Will never)."
                    : "Lam negates the past (did not); Lan strongly negates the future (will never).",
                },
                {
                  pair: "هُمْ (Hum) in Arabic vs Urdu",
                  note: isUrdu
                    ? "Urdu mein 'Hum' = We, lekin Arabic mein هُمْ = Woh sab (They)! 'Hum' ke liye نَحْنُ (Nahnu) aata hai."
                    : "Arabic هُمْ (Hum) means 'They/Them', whereas 'We' in Arabic is نَحْنُ (Naḥnu).",
                },
              ].map((row) => (
                <div
                  key={row.pair}
                  className="rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/20 p-4 space-y-1.5"
                >
                  <div className="font-serif-mint text-lg font-semibold text-[#53542F]">
                    {row.pair}
                  </div>
                  <p className="text-mint-xs text-[#5E3B28] leading-relaxed">{row.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Bottom Book Page Turn Navigation */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={pageIdx === 0}
          onClick={() => goToPage(pageIdx - 1)}
          className="rounded-[999px] bg-[#F9F2EA] hover:bg-[#53542F] hover:text-[#F9F2EA] disabled:opacity-40 disabled:pointer-events-none text-[#53542F] border border-[#53542F]/25 px-5 py-2.5 text-mint-sm font-semibold transition-all cursor-pointer"
        >
          &larr; {isUrdu ? "Pichhla Safha" : "Previous Page"}
        </button>

        <div className={`text-mint-xs font-semibold tabular-nums ${isNight ? "text-[#F9F2EA]" : "text-[#5E3B28]"}`}>
          Page {pageIdx + 1} of {pages.length}
        </div>

        <button
          type="button"
          disabled={pageIdx === pages.length - 1}
          onClick={() => goToPage(pageIdx + 1)}
          className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] disabled:opacity-40 disabled:pointer-events-none text-[#F9F2EA] px-5 py-2.5 text-mint-sm font-semibold transition-all cursor-pointer"
        >
          {isUrdu ? "Agla Safha" : "Next Page"} &rarr;
        </button>
      </div>
    </div>
  );
}

