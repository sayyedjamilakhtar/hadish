"use client";

import { useState, useEffect } from "react";

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FeedbackCategory = "idea" | "bug" | "translation" | "love" | "other";

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const [category, setCategory] = useState<FeedbackCategory>("idea");
  const [message, setMessage] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [incorrectText, setIncorrectText] = useState("");
  const [suggestedText, setSuggestedText] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Automatically detect and prefill current URL when modal opens
  useEffect(() => {
    if (isOpen) {
      if (typeof window !== "undefined") {
        setPageUrl(window.location.href);
      }
      setIsSuccess(false);
      setErrorMessage("");
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setErrorMessage("Barah-e-karam apna message ya feedback zaroor likhein.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          message,
          pageUrl,
          incorrectText: category === "translation" ? incorrectText : "",
          suggestedText: category === "translation" ? suggestedText : "",
          userEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Feedback submit karne mein error aaya.");
      }

      setIsSuccess(true);
      // Reset form fields
      setMessage("");
      setIncorrectText("");
      setSuggestedText("");
      setUserEmail("");
    } catch (err: any) {
      setErrorMessage(err.message || "Kuch ghalat hua. Barah-e-karam dobara koshish karein.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories: { id: FeedbackCategory; label: string; icon: string }[] = [
    { id: "idea", label: "Idea / Naya mashwara", icon: "💡" },
    { id: "bug", label: "Bug / Page error", icon: "🐛" },
    { id: "translation", label: "Translation issue", icon: "📝" },
    { id: "love", label: "I love it", icon: "❤️" },
    { id: "other", label: "Other / Kuch aur", icon: "💬" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-full max-w-lg bg-[#53542F] text-[#F9F2EA] rounded-[24px] border border-[#6C6E3D] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-[10px] bg-[#6C6E3D] text-[#F9F2EA] flex items-center justify-center text-lg shadow-xs">
            💬
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-[10px] hover:bg-[#6C6E3D]/50 text-[#F9F2EA]/80 hover:text-[#FFFFFF] flex items-center justify-center text-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
            aria-label="Close feedback modal"
          >
            ✕
          </button>
        </div>

        {isSuccess ? (
          /* Success Screen */
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-[50%] bg-[#6C6E3D] text-[#F9F2EA] mx-auto flex items-center justify-center text-3xl shadow-md">
              ✓
            </div>
            <h3 className="font-serif-mint text-3xl text-[#FFFFFF] font-normal">
              JazakAllahu Khairan!
            </h3>
            <p className="text-mint-base text-[#F9F2EA]/90 max-w-sm mx-auto leading-relaxed">
              Aapka feedback hum tak kamyabi se pahunch gaya hai. Hum jald is par ghaur karenge taake Hadish ko mazeed behtar banaya ja sake.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 bg-[#F9F2EA] text-[#53542F] hover:bg-[#FFFFFF] hover:text-[#000000] font-semibold py-3 px-8 rounded-[999px] text-mint-sm transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
            >
              Band karein
            </button>
          </div>
        ) : (
          /* Form Content */
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="font-serif-mint text-3xl sm:text-4xl text-[#FFFFFF] font-normal leading-tight">
                How can we make Hadish better?
              </h2>
              <p className="text-mint-sm text-[#F9F2EA]/80 mt-1.5 leading-relaxed">
                Ideas, bugs, translation corrections. It all goes straight to the team building Hadish.
              </p>
            </div>

            {/* Category selection chips */}
            <div>
              <label className="block text-mint-xs font-semibold text-[#F9F2EA]/90 uppercase tracking-wider mb-2">
                Feedback category chunein
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {categories.map((cat) => {
                  const isSelected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[10px] text-mint-sm transition-all text-left focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 ${
                        isSelected
                          ? "bg-[#F9F2EA] text-[#53542F] font-semibold shadow-sm"
                          : "bg-[#6C6E3D]/40 text-[#F9F2EA] hover:bg-[#6C6E3D] border border-[#F9F2EA]/15 font-normal"
                      }`}
                    >
                      <span className="text-base shrink-0">{cat.icon}</span>
                      <span className="truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conditional Fields: For Translation Issues */}
            {category === "translation" && (
              <div className="space-y-3 bg-[#6C6E3D]/30 border border-[#F9F2EA]/20 rounded-[16px] p-4 animate-in fade-in duration-200">
                <div className="text-mint-xs font-bold uppercase tracking-wider text-[#F9F2EA] flex items-center gap-1.5">
                  <span>📝</span>
                  <span>Translation / Tarjuma Correction Details</span>
                </div>

                <div>
                  <label className="block text-mint-xs text-[#F9F2EA]/90 mb-1">
                    Page URL ya Hadith / Section Reference:
                  </label>
                  <input
                    type="text"
                    value={pageUrl}
                    onChange={(e) => setPageUrl(e.target.value)}
                    placeholder="e.g. http://localhost:3000/bukhari/1 ya Book 1, Hadith 3"
                    className="w-full bg-[#53542F] border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] px-3.5 py-2 text-mint-sm focus:border-[#F9F2EA] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-mint-xs text-[#F9F2EA]/90 mb-1">
                    Galat lafz ya jumla (Incorrect text found on page):
                  </label>
                  <input
                    type="text"
                    value={incorrectText}
                    onChange={(e) => setIncorrectText(e.target.value)}
                    placeholder="Jo galat tarjuma ya spelling aapne dekhi..."
                    className="w-full bg-[#53542F] border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] px-3.5 py-2 text-mint-sm focus:border-[#F9F2EA] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-mint-xs text-[#F9F2EA]/90 mb-1">
                    Sahi tarjuma kya hona chahiye? (Suggested correction):
                  </label>
                  <input
                    type="text"
                    value={suggestedText}
                    onChange={(e) => setSuggestedText(e.target.value)}
                    placeholder="Aapke mutabiq sahi lafz ya jumla..."
                    className="w-full bg-[#53542F] border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] px-3.5 py-2 text-mint-sm focus:border-[#F9F2EA] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Conditional Fields: For Bug / Broken Page */}
            {category === "bug" && (
              <div className="space-y-2 bg-[#6C6E3D]/30 border border-[#F9F2EA]/20 rounded-[16px] p-4 animate-in fade-in duration-200">
                <label className="block text-mint-xs font-bold text-[#F9F2EA] uppercase tracking-wider mb-1">
                  🐛 Kis page ya section par error aaya?
                </label>
                <input
                  type="text"
                  value={pageUrl}
                  onChange={(e) => setPageUrl(e.target.value)}
                  placeholder="e.g. /bukhari/52 ya button kaam nahi kar raha"
                  className="w-full bg-[#53542F] border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] px-3.5 py-2 text-mint-sm focus:border-[#F9F2EA] focus:outline-none"
                />
              </div>
            )}

            {/* Main Feedback Message Textarea */}
            <div>
              <label className="block text-mint-xs font-semibold text-[#F9F2EA]/90 uppercase tracking-wider mb-1.5">
                {category === "translation"
                  ? "Tafseelat ya wazahat (Explanation):"
                  : category === "bug"
                  ? "Issue kya hai aur kaise aaya? (Bug description):"
                  : category === "idea"
                  ? "Apna idea ya feature mashwara batayein:"
                  : "Aapka message:"}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  category === "translation"
                    ? "Is tarjume ke baare me kuch aur batana chahein to yahan likhein..."
                    : category === "bug"
                    ? "Batayein kya hua, kaun sa button ya page load nahi ho raha..."
                    : "What would make Hadish better for you?"
                }
                className="w-full bg-[#6C6E3D]/30 border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] p-3.5 text-mint-sm leading-relaxed focus:border-[#F9F2EA] focus:outline-none resize-none"
                required
              />
            </div>

            {/* User contact / email (optional) */}
            <div>
              <label className="block text-mint-xs text-[#F9F2EA]/85 mb-1">
                Aapka email address (Optional — agar aap jawab chahte hain):
              </label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#6C6E3D]/30 border border-[#F9F2EA]/25 text-[#FFFFFF] placeholder-[#F9F2EA]/50 rounded-[10px] px-3.5 py-2 text-mint-sm focus:border-[#F9F2EA] focus:outline-none"
              />
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div className="p-3 rounded-[10px] bg-red-900/60 border border-red-400 text-red-100 text-mint-xs leading-normal">
                {errorMessage}
              </div>
            )}

            {/* Submit button */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#F9F2EA] hover:bg-[#FFFFFF] text-[#53542F] hover:text-[#000000] font-semibold py-3.5 px-6 rounded-[999px] text-mint-base shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#53542F] border-t-transparent rounded-full animate-spin" />
                    <span>Bheja ja raha hai...</span>
                  </>
                ) : (
                  <>
                    <span>Send feedback</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

