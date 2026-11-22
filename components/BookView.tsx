"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Book, BookData } from "@/types";
import { useSidebar } from "./SidebarContext";

interface Props {
  data: BookData;
  prevBook?: Book;
  nextBook?: Book;
  collectionSlug?: string;
  collectionName?: string;
}

export default function BookView({
  data,
  prevBook,
  nextBook,
  collectionSlug = "bukhari",
  collectionName = "Sahih al-Bukhari",
}: Props) {
  const [lang, setLang] = useState<"urdu" | "english">("urdu");
  const { setBookContext, clearBookContext, setActiveChapterNum } = useSidebar();

  useEffect(() => {
    setBookContext({
      bookNum: data.bookNum,
      title: data.title,
      hinglishTitle: data.hinglishTitle,
      chapters: data.chapters,
    });

    return () => {
      clearBookContext(data.bookNum);
    };
  }, [data, setBookContext, clearBookContext]);

  // Scrollspy for active chapter in LeftSidebar
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[data-chapter-num]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const chapNum = Number(entry.target.getAttribute("data-chapter-num"));
            if (!isNaN(chapNum)) {
              setActiveChapterNum(chapNum);
            }
          }
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [data.chapters, setActiveChapterNum]);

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
  const isMuslimIntro =
    collectionSlug === "muslim" && (data.bookNum === 0 || data.isIntroduction);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Breadcrumb & In-page Language Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav className="flex items-center gap-2 text-mint-xs sm:text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
          <Link
            href="/"
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] px-1"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/${collectionSlug}`}
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] px-1"
          >
            {collectionName}
          </Link>
          <span>/</span>
          <span className="text-[#000000] font-medium truncate max-w-[200px] sm:max-w-md">
            {isMuslimIntro ? "Introduction (Al-Muqaddimah)" : data.title}
          </span>
        </nav>

        {/* Floating Language Selector Pill */}
        <div
          className="inline-flex items-center bg-[#F9F2EA] border border-[#53542F]/20 rounded-[999px] p-[2px] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] text-mint-xs"
          role="group"
          aria-label="Language selection"
        >
          <span className="text-[#5E3B28] px-2 font-medium">Zabaan:</span>
          <button
            type="button"
            onClick={() => switchLanguage("urdu")}
            className={`px-3 py-1 font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 ${
              isUrdu
                ? "bg-[#53542F] text-[#F9F2EA] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]"
                : "text-[#000000]/75 hover:text-[#000000]"
            }`}
          >
            Urdu (Hinglish)
          </button>
          <button
            type="button"
            onClick={() => switchLanguage("english")}
            className={`px-3 py-1 font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 ${
              !isUrdu
                ? "bg-[#53542F] text-[#F9F2EA] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]"
                : "text-[#000000]/75 hover:text-[#000000]"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Section Title Banner */}
      <div className="bg-[#F9F2EA] border border-[#53542F]/20 rounded-[24px] p-6 sm:p-8 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-center gap-4 border-b border-[#53542F]/15 pb-5">
          <div className="min-w-0 break-words">
            <div className="text-mint-xs uppercase font-semibold text-[#53542F] tracking-wider">
              {isMuslimIntro
                ? "Sahih Muslim • Al-Muqaddimah"
                : collectionSlug === "muslim"
                ? `Sahih Muslim • Book ${data.bookNum} of 56`
                : `${collectionName} • Book ${data.bookNum}`}
            </div>
            <h1 className="font-serif-mint text-3xl sm:text-4xl text-[#000000] font-normal mt-1 break-words">
              {isMuslimIntro ? "Al-Muqaddimah (Introduction)" : data.title}
            </h1>
            <div className="text-mint-base text-[#5E3B28] mt-1 font-medium break-words">
              {isUrdu ? data.hinglishTitle : data.title}
            </div>
          </div>
          <div className="font-arabic text-3xl sm:text-4xl text-[#53542F] font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
            {data.arabicTitle}
          </div>
        </div>

        {isMuslimIntro && (
          <div className="mt-4 pt-3 border-t border-[#53542F]/15 text-mint-sm text-[#5E3B28] leading-relaxed">
            {isUrdu ? (
              <p>
                <strong>Khusoosi Wazahat:</strong> Yeh aam hadith ki kitaab ki tarah
                aam ahkaam ki kitab nahi hai, balki Imam Muslim (رحمه الله) ka
                tareekhi tehqeeqi muqaddama hai jisme Ilm-e-Hadith ke usool, asnad
                ki tehqeeq, thiqah aur da&apos;eef raawiyon mein farq, aur jhooti riwayaat
                se bachne ke zawaabit bayan kiye gaye hain.
              </p>
            ) : (
              <p>
                <strong>Editorial Note:</strong> This is Imam Muslim&apos;s celebrated
                scholarly treatise on Hadith methodology (Al-Muqaddimah). It establishes
                the fundamental principles of Isnād criticism, narrator credibility, and
                the stringent criteria utilized to safeguard the authentic Sunnah.
              </p>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between text-mint-xs text-[#5E3B28]">
          <span>{data.chapters.length} chapters (Baab)</span>
          <span>{data.hadiths.length} hadiths</span>
        </div>
      </div>

      {/* Chapters & Hadiths List */}
      <div className="space-y-10">
        {data.chapters.map((chapter, idx) => {
          const chapterHadiths = data.hadiths.filter((h) => h.chapterNum === chapter.num);

          return (
            <section
              key={`${chapter.num}-${idx}`}
              id={`chapter-${chapter.num}`}
              data-chapter-num={chapter.num}
              tabIndex={-1}
              className="space-y-5 chapter-anchor-target focus:outline-none"
            >
              {/* Chapter Header Box */}
              <div className="bg-[#FFFFFF] border border-[#53542F]/15 rounded-[16px] p-5 sm:p-6 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3 sm:gap-5">
                  <div className="text-mint-base font-medium text-[#000000] leading-snug min-w-0 break-words">
                    <span className="text-[#53542F] mr-2 font-bold">({chapter.num})</span>
                    <span className="font-serif-mint text-xl font-normal">
                      {isUrdu && chapter.hinglishTitle ? chapter.hinglishTitle : chapter.title}
                    </span>
                  </div>
                  {chapter.arabicTitle && (
                    <div className="font-arabic text-lg sm:text-xl text-[#5E3B28] font-bold min-w-0 w-full text-right leading-[1.85] break-words" dir="rtl">
                      {chapter.arabicTitle}
                    </div>
                  )}
                </div>

                {(chapter.introArabic || chapter.introEnglish || chapter.introHinglish) && (
                  <div className="space-y-3 text-mint-sm pt-3 border-t border-[#53542F]/10">
                    {chapter.introArabic && (
                      <div className="font-arabic text-right text-[#000000] leading-relaxed font-semibold text-base sm:text-lg whitespace-pre-line min-w-0 break-words" dir="rtl">
                        {chapter.introArabic}
                      </div>
                    )}
                    {(isUrdu ? (chapter.introHinglish || chapter.introEnglish) : (chapter.introEnglish || chapter.introHinglish)) && (
                      <div className="text-[#5E3B28] font-normal leading-relaxed whitespace-pre-line">
                        {isUrdu
                          ? (chapter.introHinglish || chapter.introEnglish)
                          : (chapter.introEnglish || chapter.introHinglish)}
                      </div>
                    )}
                  </div>
                )}

                {(isUrdu ? chapter.summaryMessage : (chapter.summaryMessageEnglish || chapter.summaryMessage)) && (
                  <div className="bg-[#F9F2EA] border-l-4 border-[#5E3B28] rounded-r-[10px] p-4 mt-3 shadow-xs">
                    <div className="text-mint-xs font-bold uppercase tracking-wide text-[#5E3B28] flex items-center gap-1.5 mb-1.5">
                      <span>💡</span>
                      <span>
                        {isUrdu
                          ? "Is baab ka ahem khulasa aur roohani sabaq (Key Takeaways):"
                          : "Key lessons and summary of this chapter:"}
                      </span>
                    </div>
                    <div className="text-mint-sm text-[#000000] leading-relaxed font-medium whitespace-pre-line">
                      {isUrdu
                        ? chapter.summaryMessage
                        : (chapter.summaryMessageEnglish || chapter.summaryMessage)}
                    </div>
                  </div>
                )}
              </div>

              {chapterHadiths.length === 0 && (
                <div className="text-mint-xs text-[#5E3B28]/80 italic px-2">
                  {isUrdu
                    ? "Is baab ke tehat Imam Bukhari (رحمه الله) ne Imaan ke buniyadi usool Quran ki aayat aur Sahaba ke aqwaal se bayan farmaye hain (alag se Sanad wali hadith darj nahi)."
                    : "In this chapter, Imam Al-Bukhari outlines the foundations of faith through Quranic verses and companions' statements (without a dedicated narrated hadith)."}
                </div>
              )}

              {/* Hadith Cards */}
              <div className="space-y-6">
                {chapterHadiths.map((hadith, hIdx) => (
                  <article
                    key={`${hadith.id}-${hadith.globalNum}-${hIdx}`}
                    id={`hadith-${hadith.globalNum}`}
                    className="chapter-anchor-target bg-[#FFFFFF] border border-[#53542F]/15 rounded-[16px] p-6 sm:p-8 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] relative hover:border-[#53542F]/40 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      {/* Decorative medallion */}
                      <div className="mt-1 text-[#53542F] select-none hidden sm:block flex-shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2L14 7L19 5L17 10L22 12L17 14L19 19L14 17L12 22L10 17L5 19L7 14L2 12L7 10L5 5L10 7Z" fillOpacity="0.35" />
                        </svg>
                      </div>

                      <div className="flex-1 space-y-5 min-w-0">
                        {/* Narrator line (Bold) */}
                        <div className="font-bold text-[#000000] text-mint-sm sm:text-mint-base">
                          {isUrdu
                            ? hadith.narrator
                            : hadith.narratorEnglish || hadith.narrator}
                        </div>

                        {/* Arabic Matan */}
                        <div
                          className="font-arabic text-right text-[#000000] text-xl sm:text-2xl leading-loose border-b border-[#53542F]/15 pb-5 min-w-0 break-words"
                          dir="rtl"
                        >
                          {hadith.arabicText}
                        </div>

                        {/* Translated text */}
                        <div
                          className="hadith-content text-[#000000] text-mint-base leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: isUrdu ? hadith.hinglishText : hadith.englishText,
                          }}
                        />

                        {/* Summary Message / Takeaway Box */}
                        <div className="bg-[#F9F2EA] border-l-4 border-[#5E3B28] rounded-r-[10px] p-4 my-4 shadow-xs">
                          <div className="text-mint-xs font-bold uppercase tracking-wide text-[#5E3B28] flex items-center gap-1.5 mb-1.5">
                            <span>💡</span>
                            <span>
                              {isUrdu
                                ? "Is hadith se humne kya seekha (Khulasa):"
                                : "Key lesson and takeaway from this hadith:"}
                            </span>
                          </div>
                          <p className="text-mint-sm text-[#000000] leading-relaxed font-medium">
                            {isUrdu
                              ? hadith.summaryMessage
                              : hadith.summaryMessageEnglish || hadith.summaryMessage}
                          </p>
                        </div>

                        {/* Reference metadata box */}
                        <div className="pt-4 border-t border-[#53542F]/15 text-mint-xs space-y-1 text-[#5E3B28]">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-bold text-[#000000]">Reference</span>
                            <span>:</span>
                            <span className="text-[#53542F] font-semibold">
                              {isMuslimIntro
                                ? `Sahih Muslim Introduction ${hadith.id}`
                                : hadith.reference}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-bold text-[#000000]">In-book reference</span>
                            <span>:</span>
                            <span>
                              {isMuslimIntro
                                ? hadith.inBookRef.replace(/^Book 0,/, "Introduction,")
                                : hadith.inBookRef}
                            </span>
                          </div>

                          {hadith.uscMsaRef && (
                            <div className="flex flex-wrap items-baseline gap-x-2 text-[#5E3B28]/80">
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

      {/* Prev / Next Footer (Book / Section based navigation) */}
      <footer className="pt-8 flex justify-between gap-4 border-t border-[#53542F]/15">
        {prevBook ? (
          <Link
            href={
              prevBook.num === 0 || prevBook.isIntroduction
                ? `/${collectionSlug}/introduction`
                : `/${collectionSlug}/${prevBook.num}`
            }
            className="bg-[#FFFFFF] border border-[#53542F]/20 hover:border-[#53542F] hover:bg-[#F9F2EA] rounded-[16px] px-5 py-4 transition-all text-left shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 max-w-[48%]"
          >
            <div className="text-mint-xs text-[#5E3B28]">
              {isUrdu ? "← Pichli Kitaab / Section" : "← Previous Book / Section"}
            </div>
            <div className="font-serif-mint font-normal text-[#000000] text-mint-base sm:text-mint-lg truncate mt-0.5">
              {prevBook.num === 0 || prevBook.isIntroduction
                ? "Al-Muqaddimah (Introduction)"
                : `${prevBook.num}. ${prevBook.title}`}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextBook ? (
          <Link
            href={
              nextBook.num === 0 || nextBook.isIntroduction
                ? `/${collectionSlug}/introduction`
                : `/${collectionSlug}/${nextBook.num}`
            }
            className="bg-[#FFFFFF] border border-[#53542F]/20 hover:border-[#53542F] hover:bg-[#F9F2EA] rounded-[16px] px-5 py-4 transition-all text-right shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 max-w-[48%]"
          >
            <div className="text-mint-xs text-[#5E3B28]">
              {isUrdu ? "Agli Kitaab / Section →" : "Next Book / Section →"}
            </div>
            <div className="font-serif-mint font-normal text-[#000000] text-mint-base sm:text-mint-lg truncate mt-0.5">
              {nextBook.num === 0 || nextBook.isIntroduction
                ? "Al-Muqaddimah (Introduction)"
                : `${nextBook.num}. ${nextBook.title}`}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </footer>
    </div>
  );
}
