"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { VocabWord } from "@/types";
import {
  DEFAULT_COLLECTIONS,
  useHadishLang,
  useWordbookStore,
} from "@/lib/useVocabPreferences";

export default function VocabBookmarksClient({ words }: { words: VocabWord[] }) {
  const { isUrdu } = useHadishLang();
  const { state, toggleBookmark, toggleBookPageBookmark } = useWordbookStore();
  const [selectedCollection, setSelectedCollection] = useState<string>("all");

  const wordMap = useMemo(() => {
    const map = new Map<number, VocabWord>();
    for (const w of words) map.set(w.rank, w);
    return map;
  }, [words]);

  const bookmarkedWords = useMemo(
    () => state.bookmarks.map((r) => wordMap.get(r)).filter((w): w is VocabWord => Boolean(w)),
    [state.bookmarks, wordMap]
  );

  const notedWords = useMemo(() => {
    return Object.entries(state.notesByRank)
      .map(([rank, note]) => ({ word: wordMap.get(Number(rank)), note }))
      .filter((entry): entry is { word: VocabWord; note: string } => Boolean(entry.word));
  }, [state.notesByRank, wordMap]);

  const collectionWords = useMemo(() => {
    const target = selectedCollection === "all" ? null : selectedCollection;
    return words.filter((w) => {
      const cols = state.collectionsByRank[w.rank] ?? [];
      if (cols.length === 0) return false;
      return target ? cols.includes(target) : true;
    });
  }, [words, state.collectionsByRank, selectedCollection]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <nav className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#B99A5B] px-1">Home</Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#B99A5B] px-1">Quranic Vocabs</Link>
        <span>/</span>
        <span className="text-[#000000] font-semibold">
          {isUrdu ? "Bookmarks aur Notes" : "My Bookmarks & Notes"}
        </span>
      </nav>

      <header className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-6">
        <h1 className="font-serif-mint text-3xl text-[#000000] font-normal">
          {isUrdu ? "Saved Alfaaz, Book Pages aur Notes" : "My Bookmarks, Collections & Notes"}
        </h1>
        <p className="text-mint-sm text-[#5E3B28] mt-1">
          {isUrdu
            ? "Apne bookmark kiye hue Quranic alfaaz, book pages aur personal study notes yahan dekhein."
            : "Quick access to your bookmarked words, book reader pages, custom collections, and personal study notes."}
        </p>
      </header>

      {/* Bookmarked Words */}
      <section className="space-y-3">
        <h2 className="font-serif-mint text-2xl text-[#000000]">
          ★ {isUrdu ? `Bookmarked Alfaaz (${bookmarkedWords.length})` : `Bookmarked Words (${bookmarkedWords.length})`}
        </h2>

        {bookmarkedWords.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-6 text-mint-sm text-[#5E3B28]">
            {isUrdu
              ? "Abhi koi lafz bookmark nahi hai. Kisi bhi word card par ☆ dabayein."
              : "No words bookmarked yet. Tap ☆ on any vocabulary card to save it here."}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {bookmarkedWords.map((w) => (
              <div
                key={w.rank}
                className="rounded-[14px] bg-[#FFFFFF] border border-[#53542F]/20 p-4 grid grid-cols-2 items-start gap-3"
              >
                <Link href={`/quranic-vocabs/word/${w.rank}`} className="min-w-0 break-words">
                  <div className="text-mint-xs font-semibold text-[#5E3B28]">
                    #{w.rank} &bull; {w.transliteration}
                  </div>
                  <div className="font-serif-mint text-xl text-[#000000] leading-snug break-words">
                    {isUrdu ? w.hinglishMeaning : w.englishMeaning}
                  </div>
                </Link>
                <div className="flex items-start justify-end gap-2.5 min-w-0">
                  <span className="font-arabic text-2xl text-[#53542F] font-bold min-w-0 flex-1 text-right leading-relaxed break-words" dir="rtl">
                    {w.arabic}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(w.rank)}
                    className="text-xs rounded-[999px] bg-[#F9F2EA] px-2.5 py-1 text-[#5E3B28] cursor-pointer shrink-0 mt-1"
                    title="Remove bookmark"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bookmarked Book Reader Pages */}
      <section className="space-y-3">
        <h2 className="font-serif-mint text-2xl text-[#000000]">
          📖 {isUrdu ? `Bookmarked Book Pages (${state.bookPageBookmarks.length})` : `Bookmarked Book Pages (${state.bookPageBookmarks.length})`}
        </h2>
        {state.bookPageBookmarks.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-6 text-mint-sm text-[#5E3B28]">
            {isUrdu
              ? "Book Reader mein ☆ Bookmark Page dabane par woh safhe yahan dikhenge."
              : "Pages you bookmark inside the Digital Book Reader will appear here."}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {state.bookPageBookmarks.map((pageId) => (
              <div
                key={pageId}
                className="inline-flex items-center gap-2 rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/25 px-3.5 py-1.5 text-mint-xs"
              >
                <Link
                  href={`/quranic-vocabs/book?page=${pageId}`}
                  className="font-semibold text-[#53542F] hover:text-[#B99A5B]"
                >
                  Open {pageId} →
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookPageBookmark(pageId)}
                  className="text-[#5E3B28] cursor-pointer"
                  aria-label={`Remove ${pageId}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Custom Collections */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-mint text-2xl text-[#000000]">
            🗂️ {isUrdu ? "Custom Collections" : "Custom Collections"}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCollection("all")}
              className={`rounded-[999px] px-3 py-1 text-mint-xs font-semibold cursor-pointer ${
                selectedCollection === "all"
                  ? "bg-[#53542F] text-[#F9F2EA]"
                  : "bg-[#F9F2EA] text-[#5E3B28]"
              }`}
            >
              All
            </button>
            {DEFAULT_COLLECTIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCollection(c)}
                className={`rounded-[999px] px-3 py-1 text-mint-xs font-semibold cursor-pointer ${
                  selectedCollection === c
                    ? "bg-[#53542F] text-[#F9F2EA]"
                    : "bg-[#F9F2EA] text-[#5E3B28]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {collectionWords.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-6 text-mint-sm text-[#5E3B28]">
            {isUrdu
              ? "Kisi bhi lafz ke Detail Page par jaakar use 'Words in Salah' ya 'Difficult Vocabulary' collection mein add karein."
              : "Open any Word Detail page to tag it into 'Words in Salah', 'Difficult Vocabulary', or your other collections."}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {collectionWords.map((w) => (
              <Link
                key={w.rank}
                href={`/quranic-vocabs/word/${w.rank}`}
                className="rounded-[14px] bg-[#FFFFFF] hover:bg-[#F9F2EA]/60 border border-[#53542F]/20 p-4 grid grid-cols-2 items-start gap-3"
              >
                <div className="min-w-0 break-words">
                  <div className="text-mint-sm font-semibold text-[#000000] leading-snug break-words">
                    #{w.rank} {w.transliteration} — {isUrdu ? w.hinglishMeaning : w.englishMeaning}
                  </div>
                  <div className="text-[11px] text-[#5E3B28] mt-0.5 break-words">
                    {(state.collectionsByRank[w.rank] ?? []).join(" • ")}
                  </div>
                </div>
                <span className="font-arabic text-2xl text-[#53542F] min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                  {w.arabic}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Personal Notes */}
      <section className="space-y-3">
        <h2 className="font-serif-mint text-2xl text-[#000000]">
          📝 {isUrdu ? `Personal Notes (${notedWords.length})` : `Personal Notes (${notedWords.length})`}
        </h2>
        {notedWords.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#53542F]/15 p-6 text-mint-sm text-[#5E3B28]">
            {isUrdu
              ? "Aapne abhi kisi lafz par personal note nahi likha hai."
              : "No personal notes saved yet. Add study notes on any word detail page."}
          </div>
        ) : (
          <div className="space-y-2.5">
            {notedWords.map(({ word, note }) => (
              <Link
                key={word.rank}
                href={`/quranic-vocabs/word/${word.rank}`}
                className="block rounded-[14px] bg-[#F9F2EA]/60 hover:bg-[#F9F2EA] border border-[#53542F]/20 p-4"
              >
                <div className="grid grid-cols-2 items-start gap-3">
                  <span className="font-semibold text-mint-sm text-[#53542F] min-w-0 break-words">
                    #{word.rank} {word.transliteration} ({isUrdu ? word.hinglishMeaning : word.englishMeaning})
                  </span>
                  <span className="font-arabic text-xl text-[#53542F] min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                    {word.arabic}
                  </span>
                </div>
                <p className="text-mint-sm text-[#000000]/85 mt-1">{note}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

