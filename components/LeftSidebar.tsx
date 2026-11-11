"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Book } from "@/types";
import { useSidebar } from "./SidebarContext";

interface LeftSidebarProps {
  books: Book[];
}

function padNum(n?: number): string {
  if (n === undefined || n === null) return "--";
  return n < 10 ? `0${n}` : `${n}`;
}

export default function LeftSidebar({ books }: LeftSidebarProps) {
  const pathname = usePathname();
  const {
    bookContext,
    activeChapterNum,
    setActiveChapterNum,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    desktopCollapsed,
    setDesktopCollapsed,
  } = useSidebar();

const HADITH_COLLECTIONS = [
  {
    id: "bukhari",
    num: 1,
    title: "Sahih al-Bukhari",
    arabicTitle: "صحيح البخاري",
    subtitleUrdu: "94 Sections • 7,245 Hadiths",
    subtitleEnglish: "94 Sections • 7,245 Hadiths",
    href: "/bukhari",
    comingSoon: false,
  },
  {
    id: "muslim",
    num: 2,
    title: "Sahih Muslim",
    arabicTitle: "صحيح مسلم",
    subtitleUrdu: "Imam Muslim bin al-Hajjaj",
    subtitleEnglish: "Imam Muslim bin al-Hajjaj",
    href: null,
    comingSoon: true,
  },
] as const;

  const [lang, setLang] = useState<"urdu" | "english">("urdu");
  const [activeTab, setActiveTab] = useState<"sections" | "chapters" | "books">("sections");
  const [searchQuery, setSearchQuery] = useState("");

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

  // Reset to sections tab if leaving a book page while on chapters tab
  useEffect(() => {
    if (!bookContext && activeTab === "chapters") {
      setActiveTab("sections");
    }
  }, [bookContext, activeTab]);

  // Clear search when switching tabs
  const handleTabSwitch = (tab: "sections" | "chapters" | "books") => {
    setActiveTab(tab);
    setSearchQuery("");
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCollections = normalizedQuery
    ? HADITH_COLLECTIONS.filter(
        (collection) =>
          collection.title.toLowerCase().includes(normalizedQuery) ||
          collection.arabicTitle.includes(searchQuery.trim()) ||
          collection.subtitleUrdu.toLowerCase().includes(normalizedQuery) ||
          collection.subtitleEnglish.toLowerCase().includes(normalizedQuery)
      )
    : HADITH_COLLECTIONS;

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileDrawerOpen) {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen, setMobileDrawerOpen]);

  // Lock body scroll on mobile drawer open
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileDrawerOpen]);

  const isUrdu = lang === "urdu";

  // Check if search query is a number for smart Hadith / Section jump
  const numericQuery = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (/^\d+$/.test(trimmed)) return parseInt(trimmed, 10);
    return null;
  }, [searchQuery]);

  // Find book containing a specific hadith number if numeric query > 0
  const matchingHadithBook = useMemo(() => {
    if (numericQuery === null) return null;
    return books.find(
      (b) =>
        b.startHadith !== undefined &&
        b.endHadith !== undefined &&
        numericQuery >= b.startHadith &&
        numericQuery <= b.endHadith
    );
  }, [books, numericQuery]);

  // Filter sections (all 94 books)
  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        String(b.num) === q ||
        b.title.toLowerCase().includes(q) ||
        b.hinglishTitle.toLowerCase().includes(q) ||
        b.arabicTitle.includes(q) ||
        (matchingHadithBook && b.num === matchingHadithBook.num)
    );
  }, [books, searchQuery, matchingHadithBook]);

  // Filter chapters (when inside a specific book)
  const filteredChapters = useMemo(() => {
    if (!bookContext) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return bookContext.chapters;
    return bookContext.chapters.filter(
      (c) =>
        String(c.num) === q ||
        c.title.toLowerCase().includes(q) ||
        (c.hinglishTitle && c.hinglishTitle.toLowerCase().includes(q)) ||
        (c.arabicTitle && c.arabicTitle.includes(q))
    );
  }, [bookContext, searchQuery]);

  const scrollToChapter = (chapterNum: number) => {
    const el = document.getElementById(`chapter-${chapterNum}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.focus({ preventScroll: true });
      setActiveChapterNum(chapterNum);
    }
    setMobileDrawerOpen(false);
  };

  // Shared sidebar inner content rendered in both Desktop panel & Mobile drawer
  const renderSidebarContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full bg-[#FFFFFF] text-[#000000]">
      {/* Top Tabs & Search */}
      <div className="px-3.5 pt-3.5 pb-2.5 border-b border-[#53542F]/15 space-y-2.5">
        <div className="flex items-center gap-2">
          {/* Segmented Pill Toggle: Sections, Chapters (when reading a book), and Books */}
          <div
            className="flex-1 min-w-0 flex items-center bg-[#F9F2EA] p-1 rounded-[999px] border border-[#53542F]/15"
            role="tablist"
            aria-label="Sidebar view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "sections"}
              onClick={() => handleTabSwitch("sections")}
              className={`flex-1 min-w-0 truncate py-1.5 px-2 rounded-[999px] text-[11px] sm:text-mint-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                activeTab === "sections"
                  ? "bg-[#FFFFFF] text-[#53542F] shadow-xs"
                  : "text-[#5E3B28]/80 hover:text-[#000000]"
              }`}
            >
              {`Sections (${books.length})`}
            </button>

            {bookContext && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "chapters"}
                onClick={() => handleTabSwitch("chapters")}
                className={`flex-1 min-w-0 truncate py-1.5 px-2 rounded-[999px] text-[11px] sm:text-mint-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                  activeTab === "chapters"
                    ? "bg-[#FFFFFF] text-[#53542F] shadow-xs"
                    : "text-[#5E3B28]/80 hover:text-[#000000]"
                }`}
              >
                {`Chapters (${bookContext.chapters.length})`}
              </button>
            )}

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "books"}
              onClick={() => handleTabSwitch("books")}
              className={`flex-1 min-w-0 truncate py-1.5 px-2 rounded-[999px] text-[11px] sm:text-mint-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                activeTab === "books"
                  ? "bg-[#FFFFFF] text-[#53542F] shadow-xs"
                  : "text-[#5E3B28]/80 hover:text-[#000000]"
              }`}
            >
              Books
            </button>
          </div>

          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              className="p-1.5 rounded-[10px] text-[#5E3B28] hover:bg-[#F9F2EA] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#0000EE]"
              aria-label="Close navigation panel"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDesktopCollapsed(true)}
              className="p-1.5 rounded-[10px] text-[#5E3B28]/80 hover:text-[#53542F] hover:bg-[#F9F2EA] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#0000EE]"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          )}
        </div>

        {/* Search Input (inspired by ihadis.com) */}
        <div className="relative">
          <svg
            className="w-4 h-4 text-[#5E3B28]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === "books"
                ? isUrdu
                  ? "Hadith ki kitab talash karein"
                  : "Search Hadith Books"
                : activeTab === "sections"
                ? isUrdu
                  ? "Section ya Hadith # search karein"
                  : "Search Section or Hadith #"
                : isUrdu
                ? "Is kitab ke chapters talash karein"
                : "Search Chapter"
            }
            aria-label={
              activeTab === "books"
                ? "Search hadith books"
                : activeTab === "sections"
                ? "Search sections"
                : "Search chapters"
            }
            className="w-full bg-[#F9F2EA]/60 focus:bg-[#FFFFFF] border border-[#53542F]/20 focus:border-[#53542F] rounded-[999px] pl-9 pr-8 py-2 text-mint-xs text-[#000000] placeholder-[#5E3B28]/60 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5E3B28]/60 hover:text-[#000000] text-xs p-0.5 rounded-full"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Smart Hadith # Direct Jump Banner when typing a number */}
      {activeTab === "sections" && matchingHadithBook && numericQuery !== null && (
        <div className="mx-3 mt-2.5 p-2.5 rounded-[12px] bg-[#F9F2EA] border border-[#53542F]/25">
          <Link
            href={`/bukhari/${matchingHadithBook.num}#hadith-${numericQuery}`}
            onClick={() => setMobileDrawerOpen(false)}
            className="flex items-center justify-between gap-2 text-mint-xs font-semibold text-[#53542F] hover:text-[#0000EE] transition-colors"
          >
            <span>
              Hadith #{numericQuery} &rarr; Book {matchingHadithBook.num}
            </span>
            <span>Go →</span>
          </Link>
        </div>
      )}

      {/* Scrollable Navigation List */}
      <div className="flex-1 overflow-y-auto mint-scrollbar px-2.5 py-2.5 space-y-1">
        {activeTab === "books" ? (
          filteredCollections.length === 0 ? (
            <div className="text-center py-8 px-4 text-mint-xs text-[#5E3B28]/70">
              {isUrdu
                ? `"${searchQuery}" se koi kitab nahi mili.`
                : `No books found matching "${searchQuery}".`}
            </div>
          ) : (
            <div className="space-y-1.5">
              {filteredCollections.map((collection) => {
                const isActiveCollection =
                  !collection.comingSoon &&
                  Boolean(collection.href && pathname?.startsWith(collection.href));
                const subtitle = isUrdu
                  ? collection.subtitleUrdu
                  : collection.subtitleEnglish;

                if (collection.comingSoon || !collection.href) {
                  return (
                    <div
                      key={collection.id}
                      aria-disabled="true"
                      className="flex items-center gap-3 px-2.5 py-2.5 rounded-[12px] border border-[#53542F]/15 bg-[#F9F2EA]/40 opacity-85 cursor-default select-none"
                    >
                      <div className="min-w-[2.25rem] h-7 px-2 rounded-[999px] flex items-center justify-center text-mint-xs font-semibold tabular-nums shrink-0 bg-[#F9F2EA] text-[#5E3B28]/70">
                        {collection.num}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-mint-sm font-medium text-[#5E3B28] truncate leading-snug">
                            {collection.title}
                          </span>
                          <span className="shrink-0 rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#5E3B28] text-[10px] font-semibold px-2 py-0.5 whitespace-nowrap">
                            Coming Soon
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <span className="text-[11px] text-[#5E3B28]/65 truncate">
                            {subtitle}
                          </span>
                          <span className="font-arabic text-xs text-[#5E3B28]/70 shrink-0" dir="rtl">
                            {collection.arabicTitle}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={collection.id}
                    href={collection.href}
                    onClick={() => {
                      setActiveTab("sections");
                      setSearchQuery("");
                      setMobileDrawerOpen(false);
                    }}
                    aria-current={isActiveCollection ? "page" : undefined}
                    className={`flex items-center gap-3 px-2.5 py-2.5 rounded-[12px] transition-all group focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                      isActiveCollection
                        ? "bg-[#F9F2EA] border border-[#53542F]/30 shadow-2xs"
                        : "hover:bg-[#F9F2EA]/60 border border-transparent"
                    }`}
                  >
                    <div
                      className={`min-w-[2.25rem] h-7 px-2 rounded-[999px] flex items-center justify-center text-mint-xs font-semibold tabular-nums shrink-0 transition-colors ${
                        isActiveCollection
                          ? "bg-[#53542F] text-[#F9F2EA]"
                          : "bg-[#F9F2EA] text-[#5E3B28] group-hover:bg-[#53542F]/15 group-hover:text-[#53542F]"
                      }`}
                    >
                      {collection.num}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-mint-sm truncate leading-snug ${
                            isActiveCollection
                              ? "font-semibold text-[#53542F]"
                              : "font-medium text-[#000000] group-hover:text-[#53542F]"
                          }`}
                        >
                          {collection.title}
                        </span>
                        <span className="font-arabic text-xs text-[#5E3B28]/80 shrink-0" dir="rtl">
                          {collection.arabicTitle}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#5E3B28]/75 mt-0.5 truncate">
                        {subtitle}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )
        ) : activeTab === "sections" ? (
          filteredBooks.length === 0 ? (
            <div className="text-center py-8 px-4 text-mint-xs text-[#5E3B28]/70">
              {isUrdu
                ? `"${searchQuery}" se koi section nahi mila.`
                : `No sections found matching "${searchQuery}".`}
            </div>
          ) : (
            filteredBooks.map((book) => {
              const isCurrentBook = pathname === `/bukhari/${book.num}`;
              return (
                <Link
                  key={book.num}
                  href={`/bukhari/${book.num}`}
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-current={isCurrentBook ? "page" : undefined}
                  className={`flex items-center gap-3 px-2.5 py-2.5 rounded-[12px] transition-all group focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                    isCurrentBook
                      ? "bg-[#F9F2EA] border border-[#53542F]/30 shadow-2xs"
                      : "hover:bg-[#F9F2EA]/60 border border-transparent"
                  }`}
                >
                  {/* Pill Number Badge matching ihadis.com */}
                  <div
                    className={`min-w-[2.25rem] h-7 px-2 rounded-[999px] flex items-center justify-center text-mint-xs font-semibold tabular-nums shrink-0 transition-colors ${
                      isCurrentBook
                        ? "bg-[#53542F] text-[#F9F2EA]"
                        : "bg-[#F9F2EA] text-[#5E3B28] group-hover:bg-[#53542F]/15 group-hover:text-[#53542F]"
                    }`}
                  >
                    {book.num}
                  </div>

                  {/* Title & Hadith Range */}
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-mint-sm truncate leading-snug ${
                        isCurrentBook
                          ? "font-semibold text-[#53542F]"
                          : "font-medium text-[#000000] group-hover:text-[#53542F]"
                      }`}
                    >
                      {isUrdu ? book.hinglishTitle : book.title}
                    </div>
                    <div className="text-mint-xs text-[#5E3B28]/80 truncate mt-0.5">
                      {book.startHadith !== undefined && book.endHadith !== undefined
                        ? `Hadith Range: ${padNum(book.startHadith)} - ${padNum(book.endHadith)}`
                        : `${book.hadithCount} hadiths`}
                    </div>
                  </div>
                </Link>
              );
            })
          )
        ) : (
          /* Chapters Tab (Current Book Chapters with Scrollspy) */
          <div className="space-y-1">
            {bookContext && (
              <div className="px-2.5 py-1.5 mb-1.5 bg-[#F9F2EA]/70 rounded-[10px] border border-[#53542F]/15">
                <div className="text-mint-xs font-semibold text-[#53542F] truncate">
                  Book {bookContext.bookNum}:{" "}
                  {isUrdu && bookContext.hinglishTitle
                    ? bookContext.hinglishTitle
                    : bookContext.title}
                </div>
              </div>
            )}

            {filteredChapters.length === 0 ? (
              <div className="text-center py-8 px-4 text-mint-xs text-[#5E3B28]/70">
                {isUrdu
                  ? "Koi chapter nahi mila."
                  : "No matching chapters found."}
              </div>
            ) : (
              filteredChapters.map((chap, idx) => {
                const isActiveChap = activeChapterNum === chap.num;
                const chapTitle =
                  isUrdu && chap.hinglishTitle ? chap.hinglishTitle : chap.title;

                return (
                  <button
                    key={`${chap.num}-${idx}`}
                    type="button"
                    onClick={() => scrollToChapter(chap.num)}
                    aria-current={isActiveChap ? "location" : undefined}
                    className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2.5 rounded-[12px] transition-all cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                      isActiveChap
                        ? "bg-[#F9F2EA] border border-[#53542F]/35 shadow-2xs"
                        : "hover:bg-[#F9F2EA]/60 border border-transparent"
                    }`}
                  >
                    <div
                      className={`min-w-[1.85rem] h-6 px-1.5 mt-0.5 rounded-[999px] flex items-center justify-center text-mint-xs font-semibold tabular-nums shrink-0 transition-colors ${
                        isActiveChap
                          ? "bg-[#53542F] text-[#F9F2EA]"
                          : "bg-[#F9F2EA] text-[#5E3B28] group-hover:bg-[#53542F]/15"
                      }`}
                    >
                      {chap.num}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-mint-xs leading-snug line-clamp-2 ${
                          isActiveChap
                            ? "font-semibold text-[#53542F]"
                            : "font-medium text-[#000000] group-hover:text-[#53542F]"
                        }`}
                      >
                        {chapTitle}
                      </div>
                      {chap.hadithNums && chap.hadithNums.length > 0 ? (
                        <div className="text-[11px] text-[#5E3B28]/75 mt-0.5">
                          Hadiths: {chap.hadithNums[0]}
                          {chap.hadithNums.length > 1
                            ? ` - ${chap.hadithNums[chap.hadithNums.length - 1]}`
                            : ""}
                        </div>
                      ) : (
                        <div className="text-[11px] text-[#5E3B28]/75 mt-0.5 italic">
                          {isUrdu ? "Baab Introduction" : "Chapter Intro"}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Left Side Panel */}
      {desktopCollapsed ? (
        <div className="hidden lg:block shrink-0">
          <div className="sticky top-20 pl-2">
            <button
              type="button"
              onClick={() => setDesktopCollapsed(false)}
              className="flex items-center gap-1.5 bg-[#F9F2EA] hover:bg-[#53542F] text-[#53542F] hover:text-[#F9F2EA] border border-[#53542F]/25 px-3 py-2 rounded-[999px] text-mint-xs font-semibold shadow-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0000EE]"
              title="Open sections navigation panel"
              aria-label="Expand sidebar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
              <span>Sections</span>
            </button>
          </div>
        </div>
      ) : (
        <aside
          className="hidden lg:block w-[300px] xl:w-[320px] shrink-0 border-r border-[#53542F]/15 bg-[#FFFFFF]"
          aria-label="Sections and chapters navigation"
        >
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
            {renderSidebarContent(false)}
          </div>
        </aside>
      )}

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Sections and chapters navigation drawer"
        >
          {/* Dimmed backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileDrawerOpen(false)}
          />

          {/* Slide-in Panel */}
          <div className="relative w-[min(320px,85vw)] h-full bg-[#FFFFFF] shadow-2xl border-r border-[#53542F]/20 z-10 flex flex-col">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}

