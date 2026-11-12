"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import FeedbackModal from "./FeedbackModal";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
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

  return (
    <header className="w-full bg-[#53542F] text-[#F9F2EA] border-b border-[#6C6E3D] sticky top-0 z-50 print:hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px]"
          >
            <div className="w-10 h-10 rounded-[50%] bg-[#F9F2EA] text-[#53542F] flex items-center justify-center font-bold text-lg shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
              ح
            </div>
            <div>
              <span className="font-serif-mint text-2xl tracking-wide text-[#F9F2EA]">
                Hadish
              </span>
              <span className="hidden sm:block text-mint-xs text-[#F9F2EA]/80 font-normal">
                Sahih al-Bukhari &bull; Authentic traditions
              </span>
            </div>
          </Link>

          {/* Desktop nav + Language switcher */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-mint-sm font-medium whitespace-nowrap">
            <Link
              href="/"
              className="text-[#F9F2EA] hover:text-[#FFFFFF] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
            >
              Home
            </Link>
            <Link
              href="/#books"
              className="text-[#F9F2EA] hover:text-[#FFFFFF] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
            >
              Books
            </Link>
            <Link
              href="/quranic-vocabs"
              className="text-[#F9F2EA] hover:text-[#FFFFFF] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
            >
              Quranic Vocabs
            </Link>
            <Link
              href="/about"
              className="text-[#F9F2EA] hover:text-[#FFFFFF] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
            >
              About Us
            </Link>
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="text-[#F9F2EA] hover:text-[#FFFFFF] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1 cursor-pointer flex items-center gap-1.5"
            >
              Feedback
            </button>

            {/* Language Switcher Pill */}
            <div
              className="flex items-center bg-[#53542F] p-[2px] rounded-[999px] border border-[#6C6E3D]"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => switchLanguage("urdu")}
                className={`px-3 py-1 text-mint-xs font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 ${lang === "urdu"
                  ? "bg-[#F9F2EA] text-[#53542F] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]"
                  : "text-[#F9F2EA]/90 hover:text-[#FFFFFF]"
                  }`}
              >
                Urdu (Hinglish)
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("english")}
                className={`px-3 py-1 text-mint-xs font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 ${lang === "english"
                  ? "bg-[#F9F2EA] text-[#53542F] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]"
                  : "text-[#F9F2EA]/90 hover:text-[#FFFFFF]"
                  }`}
              >
                English
              </button>
            </div>
          </nav>

          {/* Mobile hamburger + mini switch */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center bg-[#53542F] p-[2px] rounded-[999px] border border-[#6C6E3D] text-mint-xs">
              <button
                type="button"
                onClick={() => switchLanguage("urdu")}
                className={`px-2 py-1 rounded-[999px] font-medium transition-all ${lang === "urdu"
                  ? "bg-[#F9F2EA] text-[#53542F]"
                  : "text-[#F9F2EA]"
                  }`}
              >
                Urdu
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("english")}
                className={`px-2 py-1 rounded-[999px] font-medium transition-all ${lang === "english"
                  ? "bg-[#F9F2EA] text-[#53542F]"
                  : "text-[#F9F2EA]"
                  }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-[10px] text-[#F9F2EA] hover:bg-[#6C6E3D] transition-all focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2"
              aria-label="Navigation menu"
              aria-expanded={menuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            className="md:hidden border-t border-[#6C6E3D] py-3 space-y-2"
            aria-label="Mobile navigation"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-[#6C6E3D] rounded-[10px] text-[#F9F2EA] transition-all text-mint-sm"
            >
              Home
            </Link>
            <Link
              href="/#books"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-[#6C6E3D] rounded-[10px] text-[#F9F2EA] transition-all text-mint-sm"
            >
              Books
            </Link>
            <Link
              href="/quranic-vocabs"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-[#6C6E3D] rounded-[10px] text-[#F9F2EA] transition-all text-mint-sm"
            >
              Quranic Vocabs
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-[#6C6E3D] rounded-[10px] text-[#F9F2EA] transition-all text-mint-sm"
            >
              Hamare baare mein
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setFeedbackOpen(true);
              }}
              className="w-full text-left block px-4 py-2 hover:bg-[#6C6E3D] rounded-[10px] text-[#F9F2EA] transition-all text-mint-sm cursor-pointer"
            >
              Feedback &amp; Report
            </button>
          </nav>
        )}
      </div>

      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </header>
  );
}
