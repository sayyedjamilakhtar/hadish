"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Book, VocabCategory, VocabWord } from "@/types";
import FeedbackModal from "@/components/FeedbackModal";

interface HomePageClientProps {
  books: Book[];
  vocabWords: VocabWord[];
  vocabCategories: VocabCategory[];
}

export default function HomePageClient({
  books,
  vocabWords,
  vocabCategories,
}: HomePageClientProps) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [hadithSearch, setHadithSearch] = useState("");
  const [lang, setLang] = useState<"urdu" | "english">("urdu");

  // Sync with global language switcher
  useEffect(() => {
    const saved = localStorage.getItem("hadish_lang");
    if (saved === "english" || saved === "urdu") {
      setLang(saved);
    }

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<"urdu" | "english">;
      if (customEvent.detail) {
        setLang(customEvent.detail);
      }
    };

    window.addEventListener("hadish_lang_change", handleLangChange);
    return () => window.removeEventListener("hadish_lang_change", handleLangChange);
  }, []);

  const switchLanguage = (newLang: "urdu" | "english") => {
    setLang(newLang);
    localStorage.setItem("hadish_lang", newLang);
    window.dispatchEvent(new CustomEvent("hadish_lang_change", { detail: newLang }));
  };

  const totalHadiths = books.reduce((sum, b) => sum + b.hadithCount, 0);

  // Filtered books for quick search
  const filteredBooks = hadithSearch.trim()
    ? books.filter(
        (b) =>
          b.title.toLowerCase().includes(hadithSearch.toLowerCase()) ||
          b.hinglishTitle.toLowerCase().includes(hadithSearch.toLowerCase()) ||
          b.arabicTitle.includes(hadithSearch.trim()) ||
          b.num.toString() === hadithSearch.trim()
      )
    : books.slice(0, 4);

  return (
    <div className="w-full bg-[#F9F2EA] text-[#24251D] min-h-screen selection:bg-[#5E3B28] selection:text-[#FFFFFF]">
      {/* ========================================================= */}
      {/* 2. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#E6DCB8] bg-gradient-to-b from-[#F5EFE6] via-[#F9F2EA] to-[#F5ECE0]">
        {/* Soft illuminated manuscript radial glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FFFFFF]/70 via-transparent to-transparent" />

        {/* Subtle decorative background watermarks */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.035] flex items-center justify-center">
          <svg className="w-[800px] h-[800px]" viewBox="0 0 200 200" fill="none" stroke="#53542F" strokeWidth="0.5">
            <polygon points="100,10 120,70 185,70 135,110 155,175 100,135 45,175 65,110 15,70 80,70" />
            <circle cx="100" cy="100" r="85" />
            <circle cx="100" cy="100" r="95" strokeDasharray="2,2" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6DCB8] text-xs font-bold tracking-[0.22em] text-[#B99A5B] uppercase mb-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B99A5B]" />
            LEARN • REFLECT • GROW
            <span className="w-1.5 h-1.5 rounded-full bg-[#B99A5B]" />
          </div>

          {/* Bismillah calligraphic intro */}
          <div className="mb-4">
            <p className="font-arabic text-2xl sm:text-3xl text-[#53542F] font-bold tracking-wide" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#24251D] font-normal tracking-tight leading-[1.08] mb-6">
            Explore Knowledge.
            <br />
            <span className="italic font-normal text-[#5E3B28]">Live With Purpose.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="font-sans text-base sm:text-lg lg:text-xl text-[#77766D] max-w-2xl mx-auto leading-relaxed mb-10">
            Discover the Quran, explore authentic Hadith, and deepen your understanding of Islamic knowledge through thoughtful and accessible learning experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-14">
            <a
              href="#knowledge"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-[#53542F] hover:bg-[#3D3E22] text-[#F9F2EA] font-semibold px-8 py-3.5 rounded-full text-sm shadow-[0_2px_6px_rgba(83,84,47,0.25)] hover:shadow-[0_4px_12px_rgba(83,84,47,0.3)] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
            >
              Start Exploring
              <span className="ml-2 text-[#B99A5B]">→</span>
            </a>
            <Link
              href="/bukhari"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FFFFFF] hover:bg-[#F9F2EA] text-[#53542F] font-semibold px-8 py-3.5 rounded-full text-sm border border-[#53542F]/20 hover:border-[#53542F]/40 shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
            >
              Explore the Library
            </Link>
          </div>

          {/* Live Statistics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
            <div className="bg-[#FFFFFF] rounded-[16px] p-4 border border-[#E6DCB8] text-center shadow-xs">
              <div className="font-serif text-2xl sm:text-3xl text-[#53542F] font-bold">
                {vocabWords.length}
              </div>
              <div className="text-xs text-[#77766D] font-medium mt-0.5">
                Quranic Words
              </div>
            </div>
            <div className="bg-[#FFFFFF] rounded-[16px] p-4 border border-[#E6DCB8] text-center shadow-xs">
              <div className="font-serif text-2xl sm:text-3xl text-[#53542F] font-bold">
                {vocabCategories.length}
              </div>
              <div className="text-xs text-[#77766D] font-medium mt-0.5">
                Learning Chapters
              </div>
            </div>
            <div className="bg-[#FFFFFF] rounded-[16px] p-4 border border-[#E6DCB8] text-center shadow-xs">
              <div className="font-serif text-2xl sm:text-3xl text-[#53542F] font-bold">
                {books.length}
              </div>
              <div className="text-xs text-[#77766D] font-medium mt-0.5">
                Bukhari Books
              </div>
            </div>
            <div className="bg-[#FFFFFF] rounded-[16px] p-4 border border-[#E6DCB8] text-center shadow-xs">
              <div className="font-serif text-2xl sm:text-3xl text-[#53542F] font-bold">
                {totalHadiths.toLocaleString()}
              </div>
              <div className="text-xs text-[#77766D] font-medium mt-0.5">
                Authentic Hadiths
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. EXPLORE THE KNOWLEDGE                                  */}
      {/* ========================================================= */}
      <section id="knowledge" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6DCB8] scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-2">
              CURATED DISCIPLINES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#24251D] font-normal">
              One Space. A World of Knowledge.
            </h2>
            <p className="text-[#77766D] text-sm sm:text-base mt-3 leading-relaxed">
              Essential Islamic foundational knowledge, organized methodically for clarity, reflection, and spiritual connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Quran (Active) */}
            <Link
              href="/quranic-vocabs"
              className="group bg-[#F9F2EA] hover:bg-[#F3EBE0] rounded-[20px] p-7 sm:p-8 border border-[#E6DCB8] hover:border-[#53542F]/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/15 text-[#53542F] flex items-center justify-center font-arabic text-2xl font-bold">
                    ق
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#53542F] text-[#F9F2EA]">
                    Active • 600 Words
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#24251D] group-hover:text-[#53542F] transition-colors mb-2">
                  Quran
                </h3>
                <p className="text-[#77766D] text-sm sm:text-base leading-relaxed mb-4">
                  Explore frequently repeated Quranic vocabulary, word roots, and deep contextual meanings through guided lessons and flashcards.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-[#5E3B28]">
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">12 Categories</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Spaced Repetition</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Audio Pronunciation</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6DCB8] flex items-center justify-between text-sm font-semibold text-[#53542F] group-hover:text-[#B99A5B] transition-colors">
                <span>Explore Quranic Vocabulary</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>

            {/* Card 2: Hadith (Active) */}
            <Link
              href="/hadith"
              className="group bg-[#F9F2EA] hover:bg-[#F3EBE0] rounded-[20px] p-7 sm:p-8 border border-[#E6DCB8] hover:border-[#53542F]/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/15 text-[#53542F] flex items-center justify-center font-arabic text-2xl font-bold">
                    ص
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#53542F] text-[#F9F2EA]">
                    Active • 94 Books
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#24251D] group-hover:text-[#53542F] transition-colors mb-2">
                  Hadith
                </h3>
                <p className="text-[#77766D] text-sm sm:text-base leading-relaxed mb-4">
                  Discover authentic Hadith collections. Read Sahih al-Bukhari with verified chains, clear Hinglish explanations, and parallel Arabic and English texts.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-[#5E3B28]">
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Sahih al-Bukhari</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">7,563 Traditions</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Urdu &amp; English</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6DCB8] flex items-center justify-between text-sm font-semibold text-[#53542F] group-hover:text-[#B99A5B] transition-colors">
                <span>Browse Hadith Library</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>

            {/* Card 3: Sunnah (Coming Soon) */}
            <div className="bg-[#F9F2EA]/75 rounded-[20px] p-7 sm:p-8 border border-[#E6DCB8] shadow-xs flex flex-col justify-between opacity-90">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/15 text-[#77766D] flex items-center justify-center font-arabic text-2xl font-bold">
                    س
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFFFFF] text-[#77766D] border border-[#E6DCB8]">
                    Coming Soon
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#24251D] mb-2">
                  Sunnah
                </h3>
                <p className="text-[#77766D] text-sm sm:text-base leading-relaxed mb-4">
                  Learn about Prophetic teachings, daily routines, Shamail (personal characteristics), and authentic Sunnah practices for modern life.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-[#77766D]">
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Prophetic Habits</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Daily Sunnahs</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Character</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6DCB8] flex items-center justify-between text-sm text-[#77766D] font-medium">
                <span>In Editorial Development</span>
                <span>✦</span>
              </div>
            </div>

            {/* Card 4: Personal Growth (Coming Soon) */}
            <div className="bg-[#F9F2EA]/75 rounded-[20px] p-7 sm:p-8 border border-[#E6DCB8] shadow-xs flex flex-col justify-between opacity-90">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/15 text-[#77766D] flex items-center justify-center font-arabic text-2xl font-bold">
                    ت
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFFFFF] text-[#77766D] border border-[#E6DCB8]">
                    Coming Soon
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#24251D] mb-2">
                  Personal Growth
                </h3>
                <p className="text-[#77766D] text-sm sm:text-base leading-relaxed mb-4">
                  Develop knowledge, character (Akhlaq), mindfulness (Tazkiyah), and meaningful habits grounded in timeless Islamic principles.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-[#77766D]">
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Islamic Psychology</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Tazkiyah</span>
                  <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6DCB8]">Purposeful Habits</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6DCB8] flex items-center justify-between text-sm text-[#77766D] font-medium">
                <span>In Editorial Development</span>
                <span>✦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. HADITH LIBRARY FEATURE                                 */}
      {/* ========================================================= */}
      <section id="hadith" className="py-16 sm:py-24 bg-[#F9F2EA] border-b border-[#E6DCB8] scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-2">
                AUTHENTIC SUNNAH
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#24251D] font-normal">
                Discover the Wisdom of Authentic Hadith.
              </h2>
              <p className="text-[#77766D] text-sm sm:text-base mt-3 leading-relaxed">
                Explore the teachings of Prophet Muhammad ﷺ through organized and accessible Hadith collections, presented side-by-side in Hinglish and English.
              </p>
            </div>

            <Link
              href="/hadith"
              className="inline-flex items-center gap-2 bg-[#53542F] hover:bg-[#3D3E22] text-[#F9F2EA] font-semibold px-6 py-3 rounded-full text-sm shadow-sm transition-all whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore Hadith Library</span>
              <span className="text-[#B99A5B]">→</span>
            </Link>
          </div>

          {/* Featured Collection Banner */}
          <div className="bg-[#FFFFFF] rounded-[24px] p-6 sm:p-10 border border-[#E6DCB8] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E6DCB8]">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-[18px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#53542F] flex items-center justify-center font-serif text-3xl font-bold shrink-0">
                ص
              </div>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#24251D] font-normal">
                  Sahih al-Bukhari
                </h3>
                <div className="font-arabic text-[#5E3B28] text-xl font-bold" dir="rtl">
                  الجامع المسند الصحيح المختصر
                </div>
                <div className="text-xs sm:text-sm text-[#77766D] mt-1">
                  Imam Muhammad bin Ismail al-Bukhari &bull; {books.length} Books &bull; {totalHadiths.toLocaleString()} Hadiths
                </div>
              </div>
            </div>

            {/* Quick search input */}
            <div className="w-full md:w-72">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter 94 books (e.g. Faith, Wudu)..."
                  value={hadithSearch}
                  onChange={(e) => setHadithSearch(e.target.value)}
                  className="w-full bg-[#F9F2EA] border border-[#E6DCB8] rounded-full px-4 py-2.5 text-xs text-[#24251D] placeholder-[#77766D] focus:outline-none focus:border-[#53542F] pr-8"
                />
                {hadithSearch && (
                  <button
                    onClick={() => setHadithSearch("")}
                    className="absolute right-3 top-2.5 text-xs text-[#77766D] hover:text-[#000000]"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Book Cards Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            {filteredBooks.map((b) => (
              <Link
                key={b.num}
                href={`/bukhari/${b.num}`}
                className="group bg-[#F9F2EA]/60 hover:bg-[#F9F2EA] p-4 rounded-[16px] border border-[#E6DCB8] hover:border-[#53542F]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#77766D] mb-1">
                    <span className="font-bold text-[#53542F]">Book {b.num}</span>
                    <span>{b.hadithCount} hadiths</span>
                  </div>
                  <div className="font-serif text-lg font-bold text-[#24251D] group-hover:text-[#53542F] transition-colors leading-snug">
                    {b.title}
                  </div>
                  <div className="font-arabic text-[#5E3B28] text-base mt-1" dir="rtl">
                    {b.arabicTitle}
                  </div>
                  <div className="text-xs text-[#77766D] mt-1 line-clamp-1 italic">
                    {b.hinglishTitle}
                  </div>
                </div>
                <div className="mt-4 pt-2 border-t border-[#E6DCB8]/50 flex items-center justify-between text-xs font-bold text-[#53542F] group-hover:text-[#B99A5B] transition-colors">
                  <span>Read Book</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-[#E6DCB8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77766D]">
            <span>Showing authentic verified traditions with parallel English and Hinglish commentary.</span>
            <Link
              href="/bukhari"
              className="font-bold text-[#53542F] hover:text-[#B99A5B] transition-colors"
            >
              Browse All 94 Bukhari Sections →
            </Link>
          </div>
        </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. DAILY LEARNING                                         */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6DCB8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-2">
              CONSISTENT HABIT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#24251D] font-normal">
              Make Learning a Daily Habit.
            </h2>
            <p className="text-[#77766D] text-sm sm:text-base mt-3 leading-relaxed">
              Scientifically proven spaced intervals and bite-sized lessons make Quranic understanding part of your daily routine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Step 1: Daily Sabak */}
            <div className="bg-[#F9F2EA] rounded-[20px] p-6 border border-[#E6DCB8] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#53542F] text-[#F9F2EA] font-serif font-bold text-lg flex items-center justify-center mb-4">
                  1
                </div>
                <h3 className="font-serif text-xl font-bold text-[#24251D] mb-2">
                  5 New Words a Day
                </h3>
                <p className="text-[#77766D] text-xs sm:text-sm leading-relaxed mb-4">
                  Each day brings 5 frequently occurring Quranic vocabulary words with root morphology, context, and clear English and Urdu meanings.
                </p>
              </div>
              <Link
                href="/quranic-vocabs/daily"
                className="text-xs font-bold text-[#53542F] hover:text-[#B99A5B] transition-colors inline-flex items-center gap-1"
              >
                <span>Go to Daily Lesson</span>
                <span>→</span>
              </Link>
            </div>

            {/* Step 2: Flashcards & Recall */}
            <div className="bg-[#F9F2EA] rounded-[20px] p-6 border border-[#E6DCB8] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#53542F] text-[#F9F2EA] font-serif font-bold text-lg flex items-center justify-center mb-4">
                  2
                </div>
                <h3 className="font-serif text-xl font-bold text-[#24251D] mb-2">
                  Interactive Flashcards
                </h3>
                <p className="text-[#77766D] text-xs sm:text-sm leading-relaxed mb-4">
                  Test your active recall. Flip cards to test memory, listen to standard pronunciation, and mark cards as Easy or Needs Revision.
                </p>
              </div>
              <Link
                href="/quranic-vocabs/flashcards"
                className="text-xs font-bold text-[#53542F] hover:text-[#B99A5B] transition-colors inline-flex items-center gap-1"
              >
                <span>Launch Flashcards</span>
                <span>→</span>
              </Link>
            </div>

            {/* Step 3: Spaced Revision */}
            <div className="bg-[#F9F2EA] rounded-[20px] p-6 border border-[#E6DCB8] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#53542F] text-[#F9F2EA] font-serif font-bold text-lg flex items-center justify-center mb-4">
                  3
                </div>
                <h3 className="font-serif text-xl font-bold text-[#24251D] mb-2">
                  Smart Spaced Revision
                </h3>
                <p className="text-[#77766D] text-xs sm:text-sm leading-relaxed mb-4">
                  Review words right before you are likely to forget them. Track your learning streak, mastered vocabulary, and bookmarks.
                </p>
              </div>
              <Link
                href="/quranic-vocabs/revision"
                className="text-xs font-bold text-[#53542F] hover:text-[#B99A5B] transition-colors inline-flex items-center gap-1"
              >
                <span>Review Revision Queue</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/quranic-vocabs/daily"
              className="inline-flex items-center gap-2 bg-[#53542F] hover:bg-[#3D3E22] text-[#F9F2EA] font-semibold px-8 py-3.5 rounded-full text-sm shadow-md transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
            >
              <span>Begin Learning</span>
              <span className="text-[#B99A5B]">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. COMING SOON / FUTURE HORIZONS                          */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#F9F2EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-2">
              FUTURE HORIZONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#24251D] font-normal">
              Expanding the Circle of Knowledge.
            </h2>
            <p className="text-[#77766D] text-sm sm:text-base mt-3 leading-relaxed">
              Upcoming editorial initiatives being developed to support your spiritual and personal journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Prophetic Lifestyle
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Practical guides to physical wellness, dietary balance, sleep routines, and daily Sunnah etiquette.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Daily Duas &amp; Adhkar
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Authentic morning and evening supplications from Hisn al-Muslim with word-by-word meaning and recitation.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Islamic Character &amp; Akhlaq
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Deep-dives into sincerity (Ikhlas), patience (Sabr), gratefulness (Shukr), and dealing kindly with family and society.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Islamic Educational Resources
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Printable worksheets, grammar charts, audio pronunciation drills, and structured classroom curriculum.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Wellbeing &amp; Personal Development
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Harmonizing faith with mental health, emotional resilience, intentional time management, and purposeful work.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[20px] border border-[#E6DCB8] shadow-2xs space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E6DCB8]">
                Upcoming
              </span>
              <h3 className="font-serif text-xl font-bold text-[#24251D]">
                Sahih Muslim &amp; Sunan
              </h3>
              <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                Extending our Hadith library beyond Sahih al-Bukhari to cover Sahih Muslim and the remaining Kutub al-Sittah.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. FINAL CTA                                              */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#53542F] text-[#F9F2EA]">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
          <svg className="w-[600px] h-[600px]" viewBox="0 0 100 100" fill="none" stroke="#FFFFFF" strokeWidth="0.5">
            <polygon points="50,5 60,35 95,35 70,55 80,90 50,70 20,90 30,55 5,35 40,35" />
          </svg>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-arabic text-2xl sm:text-3xl text-[#B99A5B] font-bold" dir="rtl">
            رَبِّ زِدْنِي عِلْمًا
          </p>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#FFFFFF] font-normal tracking-tight">
            Begin Your Journey of Knowledge.
          </h2>

          <p className="text-[#F9F2EA]/85 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Take a step toward deeper understanding, meaningful reflection, and lifelong learning. Start with 5 words today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <Link
              href="/quranic-vocabs/daily"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-[#B99A5B] hover:bg-[#C8AA6A] text-[#24251D] font-bold px-8 py-3.5 rounded-full text-sm shadow-md transition-all focus-visible:outline-2 focus-visible:outline-[#FFFFFF]"
            >
              Start Learning Today →
            </Link>
            <Link
              href="/quranic-vocabs"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-[#FFFFFF]/10 text-[#F9F2EA] font-semibold px-8 py-3.5 rounded-full text-sm border border-[#F9F2EA]/30 transition-all focus-visible:outline-2 focus-visible:outline-[#FFFFFF]"
            >
              Browse 600 Words
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 10. FOOTER (Homepage-scoped)                              */}
      {/* ========================================================= */}
      <footer className="bg-[#F9F2EA] border-t border-[#E6DCB8] pt-14 pb-10 text-[#24251D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-[#E6DCB8]">
            {/* Brand column */}
            <div className="md:col-span-2 space-y-4">
              <Link href="/" className="inline-block">
                <img
                  src="/logo.png"
                  alt="HayatSpace - حياة"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="text-xs text-[#5E3B28] font-bold tracking-wide">
                Knowledge That Shapes a Better Life.
              </p>
              <p className="text-xs text-[#77766D] leading-relaxed max-w-sm">
                A dedicated Islamic educational platform helping learners understand the Holy Quran and authentic Hadith traditions in a clear, serene, and distraction-free environment.
              </p>
              <div className="pt-2">
                <p className="font-arabic text-lg text-[#53542F] font-bold" dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                </p>
              </div>
            </div>

            {/* Column 2: Quran */}
            <div className="space-y-3">
              <div className="font-serif font-bold text-base text-[#53542F]">
                Quranic Words
              </div>
              <ul className="space-y-2 text-xs text-[#77766D]">
                <li>
                  <Link href="/quranic-vocabs" className="hover:text-[#53542F] transition-colors">
                    All 600 Words Catalog
                  </Link>
                </li>
                <li>
                  <Link href="/quranic-vocabs/book" className="hover:text-[#53542F] transition-colors">
                    Digital Wordbook Reader
                  </Link>
                </li>
                <li>
                  <Link href="/quranic-vocabs/daily" className="hover:text-[#53542F] transition-colors">
                    Daily 5-Word Lesson
                  </Link>
                </li>
                <li>
                  <Link href="/quranic-vocabs/flashcards" className="hover:text-[#53542F] transition-colors">
                    Smart Flashcards
                  </Link>
                </li>
                <li>
                  <Link href="/quranic-vocabs/revision" className="hover:text-[#53542F] transition-colors">
                    Spaced Revision
                  </Link>
                </li>
                <li>
                  <Link href="/quranic-vocabs/print" className="hover:text-[#53542F] transition-colors">
                    Printable Lexicon PDF
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Hadith */}
            <div className="space-y-3">
              <div className="font-serif font-bold text-base text-[#53542F]">
                Hadith Library
              </div>
              <ul className="space-y-2 text-xs text-[#77766D]">
                <li>
                  <Link href="/hadith" className="font-semibold text-[#53542F] hover:text-[#B99A5B] transition-colors">
                    All Hadith Collections →
                  </Link>
                </li>
                <li>
                  <Link href="/bukhari" className="hover:text-[#53542F] transition-colors">
                    Sahih al-Bukhari (94 Books)
                  </Link>
                </li>
                <li>
                  <Link href="/bukhari/1" className="hover:text-[#53542F] transition-colors">
                    Book 1: Revelation
                  </Link>
                </li>
                <li>
                  <Link href="/bukhari/2" className="hover:text-[#53542F] transition-colors">
                    Book 2: Belief (Iman)
                  </Link>
                </li>
                <li>
                  <Link href="/bukhari/3" className="hover:text-[#53542F] transition-colors">
                    Book 3: Knowledge
                  </Link>
                </li>
                <li>
                  <Link href="/hadith" className="text-[#77766D]/75 hover:text-[#53542F] transition-colors">
                    Sahih Muslim &amp; Sunan (Coming Soon)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Platform & Language */}
            <div className="space-y-3">
              <div className="font-serif font-bold text-base text-[#53542F]">
                Platform
              </div>
              <ul className="space-y-2 text-xs text-[#77766D]">
                <li>
                  <Link href="/about" className="hover:text-[#53542F] transition-colors">
                    About Us &amp; Mission
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(true)}
                    className="hover:text-[#53542F] transition-colors text-left cursor-pointer"
                  >
                    Feedback &amp; Error Report
                  </button>
                </li>
              </ul>

              <div className="pt-3">
                <span className="text-[11px] font-bold text-[#53542F] block mb-1.5 uppercase tracking-wider">
                  Select Language
                </span>
                <div className="inline-flex items-center bg-[#FFFFFF] p-[2px] rounded-full border border-[#E6DCB8] text-xs">
                  <button
                    type="button"
                    onClick={() => switchLanguage("urdu")}
                    className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                      lang === "urdu"
                        ? "bg-[#53542F] text-[#F9F2EA] shadow-xs"
                        : "text-[#77766D] hover:text-[#24251D]"
                    }`}
                  >
                    Urdu (Hinglish)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchLanguage("english")}
                    className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                      lang === "english"
                        ? "bg-[#53542F] text-[#F9F2EA] shadow-xs"
                        : "text-[#77766D] hover:text-[#24251D]"
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77766D]">
            <div>
              &copy; 2026 HayatSpace &bull; Dedicated solely for the sake of Allah
            </div>
            <div className="font-medium text-[#5E3B28]">
              Developed by Sayyed Jamil Akhtar
            </div>
          </div>
        </div>

        <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
      </footer>
    </div>
  );
}
