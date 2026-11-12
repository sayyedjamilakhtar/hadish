"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { VocabCategory, VocabWord } from "@/types";
import { useHadishLang } from "@/lib/useVocabPreferences";

interface VocabPrintClientProps {
  categories: VocabCategory[];
  words: VocabWord[];
}

export default function VocabPrintClient({
  categories,
  words,
}: VocabPrintClientProps) {
  const { isUrdu } = useHadishLang();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [includeExamples, setIncludeExamples] = useState(true);
  const [showBothLanguages, setShowBothLanguages] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    if (catParam && categories.some((c) => c.slug === catParam)) {
      setSelectedCategory(catParam);
    }
  }, [categories]);

  const activeCategories = useMemo(() => {
    if (selectedCategory === "all") return categories;
    return categories.filter((c) => c.slug === selectedCategory);
  }, [categories, selectedCategory]);

  const wordsByCategory = useMemo(() => {
    const map = new Map<string, VocabWord[]>();
    for (const w of words) {
      const list = map.get(w.categorySlug) ?? [];
      list.push(w);
      map.set(w.categorySlug, list);
    }
    return map;
  }, [words]);

  const visibleWordCount = useMemo(() => {
    return activeCategories.reduce(
      (sum, c) => sum + (wordsByCategory.get(c.slug)?.length ?? 0),
      0
    );
  }, [activeCategories, wordsByCategory]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Screen-only Controls */}
      <div className="space-y-4 print:hidden">
        <nav
          className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[#0000EE] transition-colors rounded-[10px] px-1">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/quranic-vocabs"
            className="hover:text-[#0000EE] transition-colors rounded-[10px] px-1"
          >
            Quranic Vocabs
          </Link>
          <span>/</span>
          <span className="text-[#000000] font-medium">Print / Save PDF</span>
        </nav>

        <div className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-serif-mint text-3xl text-[#000000] font-normal">
                {isUrdu ? "Quranic Vocabs PDF Study Sheet" : "Printable Quranic Vocabs PDF"}
              </h1>
              <p className="text-mint-sm text-[#5E3B28] mt-0.5">
                {isUrdu
                  ? 'Niche diye gaye button par click karke "Save as PDF" select karein — bilkul saaf A4 sheet taiyar hai.'
                  : 'Click Print / Save PDF below and choose "Save as PDF" for a clean A4 study sheet.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] font-semibold text-mint-sm px-6 py-2.5 shadow-xs transition-all cursor-pointer shrink-0"
            >
              {isUrdu ? "🖨️ PDF Download / Print Karein" : "🖨️ Save as PDF / Print"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#53542F]/15">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Select category for PDF"
              className="bg-[#FFFFFF] border border-[#53542F]/25 rounded-[10px] px-3 py-2 text-mint-sm text-[#000000] focus:outline-none focus:border-[#53542F]"
            >
              <option value="all">
                {isUrdu ? `All Categories (${words.length} Alfaaz)` : `All Categories (${words.length} Words)`}
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.num}. {isUrdu ? c.hinglishTitle : c.title} ({c.wordCount ?? 0})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIncludeExamples((prev) => !prev)}
              aria-pressed={includeExamples}
              className={`rounded-[10px] px-3 py-2 text-mint-xs font-semibold border transition-all cursor-pointer ${
                includeExamples
                  ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/25"
              }`}
            >
              {includeExamples
                ? isUrdu
                  ? "✓ Quran Misaal & Tips Shamil"
                  : "✓ Include Examples & Tips"
                : isUrdu
                ? "Compact List (Sirf Alfaaz)"
                : "Compact Mode (Words Only)"}
            </button>

            <button
              type="button"
              onClick={() => setShowBothLanguages((prev) => !prev)}
              aria-pressed={showBothLanguages}
              className={`rounded-[10px] px-3 py-2 text-mint-xs font-semibold border transition-all cursor-pointer ${
                showBothLanguages
                  ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                  : "bg-[#FFFFFF] text-[#5E3B28] border-[#53542F]/25"
              }`}
            >
              {showBothLanguages
                ? "✓ Hinglish + English"
                : isUrdu
                ? "Sirf Hinglish"
                : "English Only"}
            </button>
          </div>
        </div>
      </div>

      {/* Printable Sheet Document */}
      <div className="bg-[#FFFFFF] rounded-[16px] border border-[#53542F]/20 p-5 sm:p-8 print:border-none print:p-0 space-y-8">
        {/* Document Header */}
        <header className="border-b-2 border-[#53542F] pb-4 grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-3 sm:gap-4">
          <div className="min-w-0 break-words">
            <div className="text-mint-xs font-semibold uppercase tracking-wider text-[#5E3B28]">
              Hadish &bull; Quranic Arabic Study Sheet
            </div>
            <h2 className="font-serif-mint text-2xl sm:text-3xl text-[#000000] font-normal mt-0.5 break-words">
              Top Repeated Words in the Quran ({visibleWordCount} Words)
            </h2>
            <p className="text-mint-xs text-[#5E3B28] mt-1 break-words">
              {showBothLanguages
                ? "Bilingual Edition: Urdu (Hinglish) & English with Quranic Occurrences"
                : isUrdu
                ? "Urdu (Hinglish) Edition"
                : "English Edition"}
            </p>
          </div>
          <div className="font-arabic text-xl text-[#53542F] font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        </header>

        {/* Grouped Category Sections */}
        {activeCategories.map((cat) => {
          const catWords = wordsByCategory.get(cat.slug) ?? [];
          if (catWords.length === 0) return null;

          return (
            <section key={cat.slug} className="space-y-3">
              <div className="bg-[#F9F2EA] border border-[#53542F]/25 rounded-[12px] px-4 py-2.5 grid grid-cols-2 items-center gap-3 print-avoid-break">
                <div className="min-w-0 break-words">
                  <div className="font-serif-mint text-xl text-[#53542F] font-normal break-words">
                    {cat.num}. {isUrdu ? cat.hinglishTitle : cat.title}
                  </div>
                  <div className="text-mint-xs text-[#5E3B28] break-words">
                    {isUrdu ? cat.title : cat.hinglishTitle} &bull; {catWords.length} words
                  </div>
                </div>
                <div className="font-arabic text-lg text-[#53542F] font-bold min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                  {cat.arabicTitle}
                </div>
              </div>

              <div
                className={
                  includeExamples
                    ? "grid grid-cols-1 gap-2.5"
                    : "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                }
              >
                {catWords.map((word) => (
                  <div
                    key={word.rank}
                    className="print-avoid-break rounded-[12px] border border-[#53542F]/20 p-3 bg-[#FFFFFF]"
                  >
                    <div className="grid grid-cols-2 items-start gap-3">
                      <div className="min-w-0 break-words">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="text-[11px] font-bold text-[#53542F] bg-[#F9F2EA] px-2 py-0.5 rounded-[999px] tabular-nums">
                            #{word.rank}
                          </span>
                          <span className="text-[11px] font-medium text-[#5E3B28] tabular-nums">
                            {word.frequency.toLocaleString()}&times;
                          </span>
                          <span className="text-[11px] font-semibold text-[#5E3B28]">
                            &bull; {word.transliteration}
                          </span>
                          {word.root && (
                            <span className="text-[11px] text-[#5E3B28]/80" dir="rtl">
                              ({word.root})
                            </span>
                          )}
                        </div>

                        <div className="text-mint-sm font-semibold text-[#000000] break-words">
                          {isUrdu ? word.hinglishMeaning : word.englishMeaning}
                        </div>

                        {showBothLanguages && (
                          <div className="text-mint-xs text-[#5E3B28] mt-0.5 break-words">
                            {isUrdu ? word.englishMeaning : word.hinglishMeaning}
                          </div>
                        )}
                      </div>

                      <div
                        className="font-arabic text-2xl text-[#53542F] font-bold leading-relaxed min-w-0 w-full text-right break-words"
                        dir="rtl"
                      >
                        {word.arabic}
                      </div>
                    </div>

                    {includeExamples && (
                      <div className="mt-2 pt-2 border-t border-[#53542F]/10 text-[11px] text-[#5E3B28] space-y-1">
                        <div className="grid grid-cols-2 items-start gap-3">
                          <span className="min-w-0 break-words leading-relaxed">
                            <strong className="text-[#53542F]">{word.exampleRef}:</strong>{" "}
                            {isUrdu ? word.exampleHinglish : word.exampleEnglish}
                          </span>
                          <span className="font-arabic text-sm text-[#53542F] min-w-0 w-full text-right leading-[1.8] break-words" dir="rtl">
                            {word.exampleArabic}
                          </span>
                        </div>
                        <div>
                          <strong className="text-[#53542F]">
                            {isUrdu ? "Tip: " : "Tip: "}
                          </strong>
                          {isUrdu ? word.memoryTipHinglish : word.memoryTipEnglish}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

