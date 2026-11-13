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
    <>
      <header className="w-full bg-[#FFFFFF]/95 backdrop-blur-md text-[#2C2A24] border-b border-[#E8DFC8] sticky top-0 z-50 print:hidden shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] py-1"
            aria-label="HayatSpace - Home"
          >
            <img
              src="/logo.png"
              alt="HayatSpace - حياة"
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              loading="eager"
            />
          </Link>

          {/* Desktop nav + Language switcher */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5 text-mint-sm font-semibold whitespace-nowrap">
            <Link
              href="/"
              className="text-[#5E3B28] hover:text-[#000000] hover:bg-[#5E3B28]/8 transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[8px] px-3 py-1.5"
            >
              Home
            </Link>
            <Link
              href="/hadith"
              className="text-[#5E3B28] hover:text-[#000000] hover:bg-[#5E3B28]/8 transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[8px] px-3 py-1.5"
            >
              Hadith
            </Link>
            <Link
              href="/quranic-vocabs"
              className="text-[#5E3B28] hover:text-[#000000] hover:bg-[#5E3B28]/8 transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[8px] px-3 py-1.5"
            >
              Quranic Vocabs
            </Link>
            <Link
              href="/about"
              className="text-[#5E3B28] hover:text-[#000000] hover:bg-[#5E3B28]/8 transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[8px] px-3 py-1.5"
            >
              About Us
            </Link>

            {/* Dark Contact Us Button */}
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="bg-[#53542F] hover:bg-[#3D3E22] text-[#F9F2EA] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[999px] px-3.5 py-1.5 text-mint-xs font-semibold shadow-sm hover:shadow cursor-pointer flex items-center gap-1.5 border border-[#3E4022]"
            >
              <svg className="w-3.5 h-3.5 text-[#B99A5B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span>Contact Us</span>
            </button>

            {/* Dark Language Switcher Pill */}
            <div
              className="flex items-center bg-[#53542F] p-[2px] rounded-[999px] border border-[#3E4022] shadow-sm ml-1"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => switchLanguage("urdu")}
                className={`px-2.5 py-1 text-mint-xs font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 ${
                  lang === "urdu"
                    ? "bg-[#F9F2EA] text-[#53542F] font-bold shadow-sm"
                    : "text-[#F9F2EA]/85 hover:text-[#FFFFFF]"
                }`}
              >
                Urdu
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("english")}
                className={`px-2.5 py-1 text-mint-xs font-semibold rounded-[999px] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 ${
                  lang === "english"
                    ? "bg-[#F9F2EA] text-[#53542F] font-bold shadow-sm"
                    : "text-[#F9F2EA]/85 hover:text-[#FFFFFF]"
                }`}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Mobile hamburger + mini switch */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center bg-[#53542F] p-[2px] rounded-[999px] border border-[#3E4022] text-mint-xs shadow-sm">
              <button
                type="button"
                onClick={() => switchLanguage("urdu")}
                className={`px-2 py-1 rounded-[999px] font-medium transition-all ${
                  lang === "urdu"
                    ? "bg-[#F9F2EA] text-[#53542F] font-bold"
                    : "text-[#F9F2EA]/85"
                }`}
              >
                Urdu
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("english")}
                className={`px-2 py-1 rounded-[999px] font-medium transition-all ${
                  lang === "english"
                    ? "bg-[#F9F2EA] text-[#53542F] font-bold"
                    : "text-[#F9F2EA]/85"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-[10px] bg-[#53542F] text-[#F9F2EA] hover:bg-[#3D3E22] transition-all border border-[#3E4022] shadow-sm focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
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
            className="md:hidden border-t border-[#E8DFC8] bg-[#FFFFFF] px-2 py-3 space-y-2 shadow-md rounded-b-[12px]"
            aria-label="Mobile navigation"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-3.5 py-2 hover:bg-[#5E3B28]/10 rounded-[10px] text-[#5E3B28] font-medium transition-all text-mint-sm"
            >
              Home
            </Link>
            <Link
              href="/hadith"
              onClick={() => setMenuOpen(false)}
              className="block px-3.5 py-2 hover:bg-[#5E3B28]/10 rounded-[10px] text-[#5E3B28] font-medium transition-all text-mint-sm"
            >
              Hadith
            </Link>
            <Link
              href="/quranic-vocabs"
              onClick={() => setMenuOpen(false)}
              className="block px-3.5 py-2 hover:bg-[#5E3B28]/10 rounded-[10px] text-[#5E3B28] font-medium transition-all text-mint-sm"
            >
              Quranic Vocabs
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-3.5 py-2 hover:bg-[#5E3B28]/10 rounded-[10px] text-[#5E3B28] font-medium transition-all text-mint-sm"
            >
              About Us
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setFeedbackOpen(true);
              }}
              className="w-full text-center py-2.5 px-4 bg-[#53542F] hover:bg-[#3D3E22] text-[#F9F2EA] rounded-[999px] font-semibold text-mint-sm transition-all shadow-sm flex items-center justify-center gap-2 border border-[#3E4022] cursor-pointer mt-1"
            >
              <svg className="w-4 h-4 text-[#B99A5B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span>Contact Us</span>
            </button>
          </nav>
        )}
      </div>
    </header>

      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </>
  );
}
