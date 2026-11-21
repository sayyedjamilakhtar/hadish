"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Book, VocabCategory } from "@/types";
import { SidebarProvider, useSidebar } from "./SidebarContext";
import LeftSidebar from "./LeftSidebar";
import VocabSidebar from "./VocabSidebar";
import { usePathname } from "next/navigation";

function MobileBar({
  books,
  muslimBooks,
  isVocabRoute,
  vocabCategories,
  vocabTotalWords,
}: {
  books: Book[];
  muslimBooks?: Book[];
  isVocabRoute: boolean;
  vocabCategories: VocabCategory[];
  vocabTotalWords: number;
}) {
  const { bookContext, toggleMobileDrawer } = useSidebar();
  const pathname = usePathname();
  const isMuslim = pathname === "/muslim" || pathname.startsWith("/muslim/");
  const activeHadithBooks = isMuslim ? muslimBooks || [] : books;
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

  const isUrdu = lang === "urdu";

  const activeVocabCategory = isVocabRoute
    ? vocabCategories.find((c) => pathname === `/quranic-vocabs/${c.slug}`)
    : undefined;

  const currentLabel = isVocabRoute
    ? pathname === "/quranic-vocabs/book"
      ? "The Quranic Wordbook"
      : pathname === "/quranic-vocabs/daily"
      ? isUrdu
        ? "Daily Sabak"
        : "Daily Lesson"
      : pathname === "/quranic-vocabs/flashcards"
      ? "Flashcards & Quiz"
      : pathname === "/quranic-vocabs/revision"
      ? "Spaced Revision"
      : pathname === "/quranic-vocabs/bookmarks"
      ? "Bookmarks & Notes"
      : pathname === "/quranic-vocabs/progress"
      ? "Progress & Settings"
      : pathname === "/quranic-vocabs/print"
      ? "Print / Save PDF"
      : pathname.startsWith("/quranic-vocabs/word/")
      ? `Word #${pathname.split("/").pop() || ""}`
      : activeVocabCategory
      ? `${activeVocabCategory.num}. ${
          isUrdu ? activeVocabCategory.hinglishTitle : activeVocabCategory.title
        }`
      : isUrdu
      ? "Quranic Vocabs • Wordbook"
      : "Quranic Vocabs • Wordbook"
    : bookContext
    ? `Book ${bookContext.bookNum}: ${
        isUrdu && bookContext.hinglishTitle
          ? bookContext.hinglishTitle
          : bookContext.title
      }`
    : pathname === "/bukhari"
    ? isUrdu
      ? "Sahih al-Bukhari (94 Kitabein)"
      : "Sahih al-Bukhari (94 Books)"
    : pathname === "/muslim"
    ? isUrdu
      ? "Sahih Muslim (57 Kitabein)"
      : "Sahih Muslim (57 Books)"
    : pathname === "/about"
    ? isUrdu
      ? "Hamare Baare Mein"
      : "About Us"
    : isUrdu
    ? "Sections & Chapters Index"
    : "Browse Sections & Chapters";

  return (
    <div className="lg:hidden sticky top-16 z-40 bg-[#F9F2EA]/95 backdrop-blur-xs border-b border-[#53542F]/15 px-4 py-2 print:hidden">
      <button
        type="button"
        onClick={toggleMobileDrawer}
        className="w-full flex items-center justify-between gap-3 bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#53542F]/20 rounded-[12px] px-3.5 py-2 text-left shadow-2xs active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
        aria-label={
          isVocabRoute
            ? "Open Quranic vocabs navigation"
            : "Open sections and chapters navigation"
        }
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <svg
            className="w-5 h-5 text-[#53542F] shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h10M4 18h16"
            />
          </svg>
          <span className="text-mint-sm font-medium text-[#000000] truncate">
            {currentLabel}
          </span>
        </div>
        <span className="text-mint-xs font-semibold text-[#53542F] bg-[#F9F2EA] px-2.5 py-0.5 rounded-[999px] shrink-0 border border-[#53542F]/15">
          {isVocabRoute
            ? `${vocabTotalWords} Words`
            : bookContext
            ? `${bookContext.chapters.length} Baab`
            : `${activeHadithBooks.length} Sections`}
        </span>
      </button>
    </div>
  );
}

export default function AppShell({
  books,
  muslimBooks,
  vocabCategories,
  vocabTotalWords,
  children,
}: {
  books: Book[];
  muslimBooks?: Book[];
  vocabCategories: VocabCategory[];
  vocabTotalWords: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isBukhariOpen =
    pathname === "/bukhari" || pathname?.startsWith("/bukhari/");
  const isMuslimOpen =
    pathname === "/muslim" || pathname?.startsWith("/muslim/");
  const isHadithOpen = isBukhariOpen || isMuslimOpen;
  const isVocabOpen =
    pathname === "/quranic-vocabs" || pathname?.startsWith("/quranic-vocabs/");

  const activeHadithBooks = isMuslimOpen ? muslimBooks || [] : books;
  const hadithSlug = isMuslimOpen ? "muslim" : "bukhari";

  return (
    <SidebarProvider>
      {isHadithOpen || isVocabOpen ? (
        <>
          <MobileBar
            books={books}
            muslimBooks={muslimBooks}
            isVocabRoute={isVocabOpen}
            vocabCategories={vocabCategories}
            vocabTotalWords={vocabTotalWords}
          />
          <div className="w-full flex items-stretch min-h-[calc(100vh-4rem)]">
            {isVocabOpen ? (
              <VocabSidebar
                categories={vocabCategories}
                totalWords={vocabTotalWords}
              />
            ) : (
              <LeftSidebar
                books={activeHadithBooks}
                collectionSlug={hadithSlug}
                collectionName={isMuslimOpen ? "Sahih Muslim" : "Sahih al-Bukhari"}
              />
            )}
            <main
              className={`flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-8 ${
                isVocabOpen ? "pb-24 lg:pb-8" : ""
              } print:p-0`}
            >
              {children}
            </main>
          </div>

          {isVocabOpen && (
            <nav
              className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#53542F]/20 bg-[#FFFFFF]/95 backdrop-blur-sm px-2 py-1.5 print:hidden"
              aria-label="Mobile wordbook navigation"
            >
              <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
                {[
                  {
                    href: "/quranic-vocabs",
                    label: "Home",
                    active: pathname === "/quranic-vocabs",
                  },
                  {
                    href: "/quranic-vocabs/book",
                    label: "Book",
                    active: pathname === "/quranic-vocabs/book",
                  },
                  {
                    href: "/quranic-vocabs/daily",
                    label: "Daily",
                    active: pathname === "/quranic-vocabs/daily",
                  },
                  {
                    href: "/quranic-vocabs/flashcards",
                    label: "Cards",
                    active: pathname === "/quranic-vocabs/flashcards",
                  },
                  {
                    href: "/quranic-vocabs/progress",
                    label: "Progress",
                    active: pathname === "/quranic-vocabs/progress",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={`flex items-center justify-center rounded-[10px] py-2 text-[11px] font-semibold transition-colors ${
                      item.active
                        ? "bg-[#53542F] text-[#F9F2EA]"
                        : "text-[#5E3B28] hover:bg-[#F9F2EA]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </>
      ) : (
        <main
          className={
            pathname === "/"
              ? "w-full min-h-[calc(100vh-4rem)] p-0"
              : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]"
          }
        >
          {children}
        </main>
      )}
    </SidebarProvider>
  );
}

