"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Book, BookData } from "@/types";

interface Props {
  data: BookData;
  prevBook?: Book;
  nextBook?: Book;
}

export default function BookView({ data, prevBook, nextBook }: Props) {
  const [lang, setLang] = useState<"urdu" | "english">("urdu");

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

  const isUrdu = lang === "urdu";

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Breadcrumb & In-page Language Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/bukhari" className="hover:text-emerald-700 transition-colors">
            Sahih al-Bukhari
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">
            {data.title}
          </span>
        </nav>

        {/* Floating Language Selector Pill */}
        <div className="inline-flex items-center bg-white border border-gray-300 rounded-xl p-1 shadow-2xs text-xs">
          <span className="text-gray-400 px-2 font-medium">Language:</span>
          <button
            onClick={() => switchLanguage("urdu")}
            className={`px-3 py-1 font-semibold rounded-lg transition-all ${
              isUrdu
                ? "bg-emerald-700 text-white shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Urdu (Hinglish)
          </button>
          <button
            onClick={() => switchLanguage("english")}
            className={`px-3 py-1 font-semibold rounded-lg transition-all ${
              !isUrdu
                ? "bg-emerald-700 text-white shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Section Title Banner */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-emerald-800 tracking-wider">
              Sahih al-Bukhari &bull; {isUrdu ? "Section" : "Section"} {data.bookNum}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              {data.title}
            </h1>
            <div className="text-sm text-gray-600 mt-0.5">
              {isUrdu ? data.hinglishTitle : "The Book / Section of Revelation"}
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-amiri text-emerald-900 self-start sm:self-auto" dir="rtl">
            {data.arabicTitle}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
          <span>{data.chapters.length} Chapters (Baab)</span>
          <span>{data.hadiths.length} Hadiths</span>
        </div>
      </div>

      {/* Chapters & Hadiths List */}
      <div className="space-y-8">
        {data.chapters.map((chapter) => {
          const chapterHadiths = data.hadiths.filter((h) => h.chapterNum === chapter.num);

          return (
            <section key={chapter.num} className="space-y-4">
              {/* Chapter Header Box (matching Sunnah.com layout & styling) */}
              <div className="bg-[#fafaf8] border border-gray-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                    <span className="text-gray-500 mr-1.5 font-bold">({chapter.num})</span>
                    <span>Chapter: {chapter.title}</span>
                  </div>
                  {chapter.arabicTitle && (
                    <div className="font-amiri text-base sm:text-lg text-gray-900 font-bold sm:text-right shrink-0" dir="rtl">
                      {chapter.arabicTitle}
                    </div>
                  )}
                </div>

                {(chapter.introArabic || chapter.introEnglish || chapter.introHinglish) && (
                  <div className="space-y-1.5 text-xs sm:text-sm pt-1">
                    {chapter.introArabic && (
                      <div className="font-amiri text-right text-gray-900 leading-relaxed font-semibold text-sm sm:text-base" dir="rtl">
                        {chapter.introArabic}
                      </div>
                    )}
                    {(isUrdu ? (chapter.introHinglish || chapter.introEnglish) : (chapter.introEnglish || chapter.introHinglish)) && (
                      <div className="text-gray-600 italic font-medium leading-relaxed">
                        {isUrdu
                          ? (chapter.introHinglish || chapter.introEnglish)
                          : (chapter.introEnglish || chapter.introHinglish)}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Hadith Cards */}
              <div className="space-y-5">
                {chapterHadiths.map((hadith) => (
                  <article
                    key={hadith.id}
                    id={`hadith-${hadith.globalNum}`}
                    className="bg-[#fafaf7] border border-[#e6e5dd] rounded-xl p-5 sm:p-7 shadow-xs relative"
                  >
                    <div className="flex items-start gap-3">
                      {/* Sunnah.com floral icon badge */}
                      <div className="mt-0.5 text-emerald-700/70 select-none hidden sm:block flex-shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2L14 7L19 5L17 10L22 12L17 14L19 19L14 17L12 22L10 17L5 19L7 14L2 12L7 10L5 5L10 7Z" fillOpacity="0.4" />
                        </svg>
                      </div>

                      <div className="flex-1 space-y-4 min-w-0">
                        {/* Narrator line (Bold) */}
                        <div className="font-bold text-gray-900 text-sm sm:text-base">
                          {isUrdu
                            ? hadith.narrator
                            : hadith.narratorEnglish || hadith.narrator}
                        </div>

                        {/* Arabic Matan */}
                        <div
                          className="font-arabic text-right text-gray-900 text-xl sm:text-2xl leading-loose border-b border-[#e8e7e1] pb-4"
                          dir="rtl"
                        >
                          {hadith.arabicText}
                        </div>

                        {/* Translated text */}
                        <div
                          className="hadith-content text-gray-800 text-sm sm:text-base leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: isUrdu ? hadith.hinglishText : hadith.englishText,
                          }}
                        />

                        {/* Summary Message / Takeaway Box */}
                        <div className="bg-[#fef9ee] border-l-3 border-amber-500 rounded-r-lg p-3.5 my-3 shadow-2xs">
                          <div className="text-xs font-bold uppercase tracking-wide text-amber-900 flex items-center gap-1.5 mb-1">
                            <span>💡</span>
                            <span>
                              {isUrdu
                                ? "Is Hadith Se Humne Kya Seekha (Summary):"
                                : "Key Lesson & Takeaway from this Hadith:"}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                            {isUrdu
                              ? hadith.summaryMessage
                              : hadith.summaryMessageEnglish || hadith.summaryMessage}
                          </p>
                        </div>

                        {/* Sunnah.com Metadata box */}
                        <div className="pt-4 border-t border-[#e8e7e1] text-xs space-y-1 text-gray-600">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-bold text-gray-800">Reference</span>
                            <span>:</span>
                            <span className="text-emerald-800 font-medium">
                              {hadith.reference}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-bold text-gray-800">In-book reference</span>
                            <span>:</span>
                            <span>{hadith.inBookRef}</span>
                          </div>

                          {hadith.uscMsaRef && (
                            <div className="flex flex-wrap items-baseline gap-x-2 text-gray-500">
                              <span>USC-MSA web (English) reference</span>
                              <span>:</span>
                              <span>{hadith.uscMsaRef}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Prev / Next Footer (Section based navigation) */}
      <footer className="pt-6 flex justify-between gap-4 border-t border-gray-200">
        {prevBook ? (
          <Link
            href={`/bukhari/${prevBook.num}`}
            className="bg-white border border-gray-200 hover:border-emerald-600 hover:bg-emerald-50/40 rounded-xl px-4 py-3 transition-all text-left shadow-xs"
          >
            <div className="text-xs text-gray-500">
              {isUrdu ? "← Pichla Section" : "← Previous Section"}
            </div>
            <div className="font-semibold text-gray-800 text-sm truncate">
              {prevBook.num}. {prevBook.title}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextBook ? (
          <Link
            href={`/bukhari/${nextBook.num}`}
            className="bg-white border border-gray-200 hover:border-emerald-600 hover:bg-emerald-50/40 rounded-xl px-4 py-3 transition-all text-right shadow-xs"
          >
            <div className="text-xs text-gray-500">
              {isUrdu ? "Agla Section →" : "Next Section →"}
            </div>
            <div className="font-semibold text-gray-800 text-sm truncate">
              {nextBook.num}. {nextBook.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </footer>
    </div>
  );
}
