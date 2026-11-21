"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import FeedbackModal from "./FeedbackModal";

export default function SiteFooter() {
  const [lang, setLang] = useState<"urdu" | "english">("urdu");
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("hadish_lang") as "urdu" | "english" | null;
    if (saved === "urdu" || saved === "english") {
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

  return (
    <footer className="w-full bg-[#F9F2EA] border-t border-[#E6DCB8] pt-14 pb-10 text-[#24251D] print:hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-[#E6DCB8]">
          {/* Brand column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block" aria-label="HayatSpace Home">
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
                <Link href="/muslim" className="hover:text-[#53542F] transition-colors">
                  Sahih Muslim (57 Books)
                </Link>
              </li>
              <li>
                <Link href="/muslim/1" className="hover:text-[#53542F] transition-colors">
                  Book 1: Faith (Iman)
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
                  Contact Us &amp; Feedback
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
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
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
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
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
  );
}
