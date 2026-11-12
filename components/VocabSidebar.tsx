"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { VocabCategory } from "@/types";
import { useSidebar } from "./SidebarContext";
import { useHadishLang, useWordbookStore } from "@/lib/useVocabPreferences";

interface VocabSidebarProps {
  categories: VocabCategory[];
  totalWords: number;
}

export default function VocabSidebar({
  categories,
  totalWords,
}: VocabSidebarProps) {
  const pathname = usePathname();
  const { isUrdu } = useHadishLang();
  const {
    state,
    learnedCount: memorizedCount,
    revisionRanks,
  } = useWordbookStore();
  const {
    mobileDrawerOpen,
    setMobileDrawerOpen,
    desktopCollapsed,
    setDesktopCollapsed,
  } = useSidebar();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileDrawerOpen) {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileDrawerOpen, setMobileDrawerOpen]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        String(c.num).includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.hinglishTitle.toLowerCase().includes(q) ||
        c.arabicTitle.includes(searchQuery.trim())
    );
  }, [categories, searchQuery]);

  const renderContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full bg-[#FFFFFF] text-[#000000]">
      {/* Top Pill & Collapse */}
      <div className="px-3.5 pt-3.5 pb-2.5 border-b border-[#53542F]/15 space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0 truncate py-1.5 px-3 rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/15 text-[#53542F] text-mint-xs font-semibold text-center">
            {`Quranic Vocabs (${totalWords})`}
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

        {/* Wordbook Study Sections */}
        <nav className="grid grid-cols-2 gap-1.5" aria-label="Wordbook sections">
          {[
            {
              href: "/quranic-vocabs",
              label: isUrdu ? "Overview" : "Overview",
              active: pathname === "/quranic-vocabs",
            },
            {
              href: "/quranic-vocabs/book",
              label: isUrdu ? "Read Book" : "Read Book",
              active: pathname === "/quranic-vocabs/book",
            },
            {
              href: "/quranic-vocabs/daily",
              label: isUrdu ? "Daily Sabak" : "Daily",
              active: pathname === "/quranic-vocabs/daily",
            },
            {
              href: "/quranic-vocabs/flashcards",
              label: "Flashcards",
              active: pathname === "/quranic-vocabs/flashcards",
            },
            {
              href: "/quranic-vocabs/revision",
              label: "Revision",
              badge: revisionRanks.length,
              active: pathname === "/quranic-vocabs/revision",
            },
            {
              href: "/quranic-vocabs/bookmarks",
              label: "Bookmarks",
              badge: state.bookmarks.length,
              active: pathname === "/quranic-vocabs/bookmarks",
            },
            {
              href: "/quranic-vocabs/progress",
              label: "Progress",
              active: pathname === "/quranic-vocabs/progress",
            },
            {
              href: "/quranic-vocabs/print",
              label: isUrdu ? "Print PDF" : "Print PDF",
              active: pathname === "/quranic-vocabs/print",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileDrawerOpen(false)}
              aria-current={item.active ? "page" : undefined}
              className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-[999px] text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                item.active
                  ? "bg-[#53542F] text-[#F9F2EA]"
                  : "bg-[#F9F2EA] text-[#5E3B28] hover:bg-[#53542F]/15"
              }`}
            >
              <span className="truncate">{item.label}</span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0 text-[10px] tabular-nums ${
                    item.active
                      ? "bg-[#F9F2EA]/20 text-[#F9F2EA]"
                      : "bg-[#FFFFFF] text-[#53542F]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Search Input */}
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
              isUrdu ? "Category talash karein" : "Search categories"
            }
            aria-label="Search vocab categories"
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

      {/* Category Links List */}
      <div className="flex-1 overflow-y-auto mint-scrollbar px-2.5 py-2.5 space-y-1">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-8 px-4 text-mint-xs text-[#5E3B28]/70">
            {isUrdu
              ? `"${searchQuery}" se koi category nahi mili.`
              : `No categories found matching "${searchQuery}".`}
          </div>
        ) : (
          filteredCategories.map((cat) => {
            const href = `/quranic-vocabs/${cat.slug}`;
            const isCurrent = pathname === href;
            return (
              <Link
                key={cat.slug}
                href={href}
                onClick={() => setMobileDrawerOpen(false)}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex items-center gap-3 px-2.5 py-2.5 rounded-[12px] transition-all group focus-visible:outline-2 focus-visible:outline-[#0000EE] ${
                  isCurrent
                    ? "bg-[#F9F2EA] border border-[#53542F]/30 shadow-2xs"
                    : "hover:bg-[#F9F2EA]/60 border border-transparent"
                }`}
              >
                <div
                  className={`min-w-[2.25rem] h-7 px-2 rounded-[999px] flex items-center justify-center text-mint-xs font-semibold tabular-nums shrink-0 transition-colors ${
                    isCurrent
                      ? "bg-[#53542F] text-[#F9F2EA]"
                      : "bg-[#F9F2EA] text-[#5E3B28] group-hover:bg-[#53542F]/15 group-hover:text-[#53542F]"
                  }`}
                >
                  {cat.num}
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className={`text-mint-sm truncate leading-snug ${
                      isCurrent
                        ? "font-semibold text-[#53542F]"
                        : "font-medium text-[#000000] group-hover:text-[#53542F]"
                    }`}
                  >
                    {isUrdu ? cat.hinglishTitle : cat.title}
                  </div>
                  <div className="grid grid-cols-2 items-start gap-2 text-[11px] text-[#5E3B28]/75 mt-0.5">
                    <span className="min-w-0 break-words">
                      {cat.wordCount ?? 0} {isUrdu ? "Alfaaz" : "Words"}
                    </span>
                    <span className="font-arabic text-xs min-w-0 w-full text-right leading-relaxed break-words" dir="rtl">
                      {cat.arabicTitle}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>

      {/* Memorized Progress Footer */}
      <div className="px-3.5 py-2.5 border-t border-[#53542F]/15 bg-[#F9F2EA]/50 text-mint-xs text-[#5E3B28] flex items-center justify-between">
        <span className="font-medium">
          {isUrdu ? "Yaad kiye gaye:" : "Memorized:"}
        </span>
        <span className="font-semibold text-[#53542F] tabular-nums">
          {memorizedCount} / {totalWords}
        </span>
      </div>
    </div>
  );

  return (
    <>
      {desktopCollapsed ? (
        <div className="hidden lg:block shrink-0 print:hidden">
          <div className="sticky top-20 pl-2">
            <button
              type="button"
              onClick={() => setDesktopCollapsed(false)}
              className="flex items-center gap-1.5 bg-[#F9F2EA] hover:bg-[#53542F] text-[#53542F] hover:text-[#F9F2EA] border border-[#53542F]/25 px-3 py-2 rounded-[999px] text-mint-xs font-semibold shadow-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0000EE]"
              title="Open Quranic Vocabs navigation"
              aria-label="Expand sidebar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
              <span>Vocabs</span>
            </button>
          </div>
        </div>
      ) : (
        <aside
          className="hidden lg:block w-[300px] xl:w-[320px] shrink-0 border-r border-[#53542F]/15 bg-[#FFFFFF] print:hidden"
          aria-label="Quranic vocabulary categories navigation"
        >
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
            {renderContent(false)}
          </div>
        </aside>
      )}

      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Quranic vocabulary navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-[min(320px,85vw)] h-full bg-[#FFFFFF] shadow-2xl border-r border-[#53542F]/20 z-10 flex flex-col">
            {renderContent(true)}
          </div>
        </div>
      )}
    </>
  );
}

