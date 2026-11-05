"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"urdu" | "english">("urdu");

  useEffect(() => {
    const saved = localStorage.getItem("hadish_lang");
    if (saved === "english" || saved === "urdu") {
      setLang(saved);
    }
  }, []);

  const switchLanguage = (newLang: "urdu" | "english") => {
    setLang(newLang);
    localStorage.setItem("hadish_lang", newLang);
    window.dispatchEvent(new CustomEvent("hadish_lang_change", { detail: newLang }));
  };

  return (
    <nav className="bg-emerald-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-lg shadow">
              ح
            </div>
            <div>
              <span className="text-xl font-bold tracking-wide">Hadish</span>
              <span className="hidden sm:block text-xs text-emerald-300">
                Sahih al-Bukhari &bull; Sunnah.com Sequence
              </span>
            </div>
          </Link>

          {/* Desktop nav + Language Switcher */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/bukhari"
              className="hover:text-amber-300 transition-colors"
            >
              📖 Sahih al-Bukhari
            </Link>
            <Link
              href="/about"
              className="hover:text-amber-300 transition-colors"
            >
              ℹ️ Hamare Baare Mein
            </Link>

            {/* Language Switcher Button Group */}
            <div className="flex items-center bg-emerald-950/60 p-1 rounded-xl border border-emerald-700/50">
              <button
                onClick={() => switchLanguage("urdu")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  lang === "urdu"
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-emerald-200 hover:text-white"
                }`}
                title="Hinglish / Roman Urdu"
              >
                Urdu (Hinglish)
              </button>
              <button
                onClick={() => switchLanguage("english")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  lang === "english"
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-emerald-200 hover:text-white"
                }`}
                title="English Translation"
              >
                English
              </button>
            </div>
          </div>

          {/* Mobile hamburger + mini switch */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center bg-emerald-950/60 p-0.5 rounded-lg border border-emerald-700/50 text-xs">
              <button
                onClick={() => switchLanguage("urdu")}
                className={`px-2 py-1 rounded font-medium ${
                  lang === "urdu" ? "bg-amber-500 text-white" : "text-emerald-200"
                }`}
              >
                Urdu
              </button>
              <button
                onClick={() => switchLanguage("english")}
                className={`px-2 py-1 rounded font-medium ${
                  lang === "english" ? "bg-amber-500 text-white" : "text-emerald-200"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-emerald-700 transition-colors"
              aria-label="Menu"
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
          <div className="md:hidden border-t border-emerald-700 py-3 space-y-2">
            <Link
              href="/bukhari"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-emerald-700 rounded-lg transition-colors"
            >
              📖 Sahih al-Bukhari
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-emerald-700 rounded-lg transition-colors"
            >
              ℹ️ Hamare Baare Mein
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
