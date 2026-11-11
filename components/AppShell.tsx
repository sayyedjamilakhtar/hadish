"use client";

import React, { useEffect, useState } from "react";
import { Book } from "@/types";
import { SidebarProvider, useSidebar } from "./SidebarContext";
import LeftSidebar from "./LeftSidebar";
import { usePathname } from "next/navigation";

function MobileBar({ books }: { books: Book[] }) {
  const { bookContext, toggleMobileDrawer } = useSidebar();
  const pathname = usePathname();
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

  const currentLabel = bookContext
    ? `Book ${bookContext.bookNum}: ${
        isUrdu && bookContext.hinglishTitle
          ? bookContext.hinglishTitle
          : bookContext.title
      }`
    : pathname === "/bukhari"
    ? isUrdu
      ? "Tamam Sections (94 Kitabein)"
      : "Sahih al-Bukhari (94 Books)"
    : pathname === "/about"
    ? isUrdu
      ? "Hamare Baare Mein"
      : "About Us"
    : isUrdu
    ? "Sections & Chapters Index"
    : "Browse Sections & Chapters";

  return (
    <div className="lg:hidden sticky top-16 z-40 bg-[#F9F2EA]/95 backdrop-blur-xs border-b border-[#53542F]/15 px-4 py-2">
      <button
        type="button"
        onClick={toggleMobileDrawer}
        className="w-full flex items-center justify-between gap-3 bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#53542F]/20 rounded-[12px] px-3.5 py-2 text-left shadow-2xs active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE]"
        aria-label="Open sections and chapters navigation"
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
          {bookContext
            ? `${bookContext.chapters.length} Baab`
            : `${books.length} Sections`}
        </span>
      </button>
    </div>
  );
}

export default function AppShell({
  books,
  children,
}: {
  books: Book[];
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <MobileBar books={books} />
      <div className="w-full flex items-stretch min-h-[calc(100vh-4rem)]">
        <LeftSidebar books={books} />
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-8">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}

