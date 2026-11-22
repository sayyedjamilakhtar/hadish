import Link from "next/link";
import { getAllMuslimBooks } from "@/lib/muslim";

export const metadata = {
  title: "Sahih Muslim — HayatSpace",
  description:
    "Sahih Muslim ke 56 mustanad kitabein (Canonical Books, Hadiths 8 to 3033) aur Al-Muqaddimah (Introduction) Urdu (Hinglish) aur English mein.",
};

export default function MuslimPage() {
  const allBooks = getAllMuslimBooks();
  const introBook = allBooks.find((b) => b.isIntroduction || b.num === 0);
  const canonicalBooks = allBooks.filter((b) => !b.isIntroduction && b.num > 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-1 sm:px-0 pb-16">
      {/* Header & Breadcrumb */}
      <div>
        <nav
          className="flex items-center gap-2 text-mint-sm text-[#5E3B28] mb-2"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] px-1"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href="/hadith"
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] px-1"
          >
            Hadith Collections
          </Link>
          <span>/</span>
          <span className="text-[#000000] font-medium">Sahih Muslim</span>
        </nav>

        <h1 className="font-serif-mint text-3xl sm:text-4xl text-[#000000] font-normal">
          Sahih Muslim
        </h1>
        <div
          className="font-arabic text-xl sm:text-2xl text-[#5E3B28] mt-0.5 font-bold"
          dir="rtl"
        >
          صحيح مسلم
        </div>
        <p className="text-mint-base text-[#000000]/80 mt-2 leading-relaxed max-w-3xl">
          Imam Muslim ibn al-Hajjaj al-Naysaburi (رحمه الله) ki azeem tareen mustanad
          kitaab. Isme{" "}
          <strong>56 Canonical Hadith Books (Kitabein)</strong> shamil hain jinme{" "}
          <strong>Hadiths 8 se 3,033</strong> (Fu&apos;ad &apos;Abd al-Baqi numbering) aur
          7,400+ asnad darj hain, aur aaghaz mein Imam Muslim ka azeem tareen{" "}
          <strong>Al-Muqaddimah (Introduction to Hadith Methodology)</strong> maujood hai.
        </p>
      </div>

      {/* Featured Introduction Card (Al-Muqaddimah) */}
      {introBook && (
        <div className="space-y-3">
          <div className="text-mint-xs uppercase tracking-wider font-bold text-[#53542F] flex items-center gap-2">
            <span>📜</span>
            <span>Scholarly Treatise &amp; Methodology</span>
          </div>

          <Link
            href="/muslim/introduction"
            className="block bg-gradient-to-br from-[#F9F2EA] to-[#FFFFFF] border-2 border-[#53542F]/30 hover:border-[#53542F] rounded-[20px] p-5 sm:p-6 transition-all group shadow-[rgba(0,0,0,0.12)_0px_2px_4px_0px] hover:shadow-[rgba(0,0,0,0.16)_0px_4px_12px_0px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[14px] bg-[#53542F] text-[#F9F2EA] flex items-center justify-center font-bold text-mint-sm sm:text-mint-base shrink-0 shadow-xs">
                  Intro
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-serif-mint text-2xl sm:text-3xl text-[#000000] group-hover:text-[#53542F] transition-colors font-normal leading-tight">
                      Al-Muqaddimah (Introduction)
                    </span>
                    <span className="text-mint-xs text-[#53542F] bg-[#F9F2EA] border border-[#53542F]/30 px-2.5 py-0.5 rounded-[999px] font-semibold">
                      Hadiths 1 – 7 • 91 Asnad
                    </span>
                  </div>
                  <div
                    className="font-arabic text-xl text-[#5E3B28] font-bold mt-1"
                    dir="rtl"
                  >
                    المقدمة لصحيح مسلم
                  </div>
                  <p className="text-mint-sm text-[#5E3B28] mt-2 leading-relaxed max-w-2xl">
                    Imam Muslim (رحمه الله) ka tareekhi muqaddama: Ilm-e-Hadith ke usool,
                    asnad ki tehqeeq, raawiyon ke darjaat (ثقات vs ضعفاء), aur jhooti
                    riwayaat ke radd ke qawaneen.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#53542F] font-semibold text-mint-sm group-hover:text-[#B99A5B] transition-colors self-end sm:self-center shrink-0">
                <span>Read Introduction</span>
                <span className="text-lg group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Canonical Hadith Books Section (1 to 56) */}
      <div className="space-y-4 pt-4 border-t border-[#53542F]/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-mint text-2xl sm:text-3xl text-[#000000] font-normal">
              Canonical Hadith Books
            </h2>
            <p className="text-mint-xs sm:text-mint-sm text-[#5E3B28] mt-0.5">
              56 Books &bull; Hadiths 8 &ndash; 3,033 (Sunnah.com Official Sequence)
            </p>
          </div>
          <span className="text-mint-xs text-[#53542F] bg-[#F9F2EA] border border-[#53542F]/20 px-3 py-1 rounded-[999px] font-medium self-start sm:self-auto">
            {canonicalBooks.length} Books Complete
          </span>
        </div>

        {/* 56 Books List */}
        <div className="space-y-2.5">
          {canonicalBooks.map((book) => (
            <Link
              key={book.num}
              href={`/muslim/${book.num}`}
              className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-2 items-center gap-3 sm:gap-4 bg-[#FFFFFF] hover:bg-[#F9F2EA] border border-[#53542F]/15 hover:border-[#53542F] rounded-[16px] px-3.5 sm:px-5 py-3.5 transition-all group shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
            >
              {/* Left Block: Number Badge + Content */}
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                {/* Book number badge (1 to 56) */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] bg-[#53542F] text-[#F9F2EA] flex items-center justify-center font-bold text-mint-xs sm:text-mint-sm shrink-0 transition-colors shadow-xs">
                  {book.num}
                </div>

                {/* Title, Arabic (on mobile), & Hinglish subtitle */}
                <div className="min-w-0 flex-1 break-words">
                  {/* English Title + Range badge */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif-mint text-lg sm:text-2xl text-[#000000] group-hover:text-[#53542F] transition-colors font-normal leading-snug sm:leading-tight break-words">
                      {book.title}
                    </span>
                    {book.startHadith !== undefined && book.endHadith !== undefined ? (
                      <span className="text-mint-xs text-[#53542F] bg-[#F9F2EA] border border-[#53542F]/20 px-2 py-0.5 rounded-[999px] font-medium leading-none shrink-0">
                        Hadiths {book.startHadith} &ndash; {book.endHadith}
                      </span>
                    ) : (
                      <span className="text-mint-xs text-[#53542F] bg-[#F9F2EA] border border-[#53542F]/20 px-2 py-0.5 rounded-[999px] font-medium leading-none shrink-0">
                        {book.hadithCount} hadiths
                      </span>
                    )}
                  </div>

                  {/* Mobile-only Arabic title */}
                  <div
                    className="sm:hidden font-arabic text-base text-[#5E3B28] font-bold leading-relaxed text-right mt-1 min-w-0 break-words"
                    dir="rtl"
                  >
                    {book.arabicTitle}
                  </div>

                  {/* Hinglish subtitle */}
                  <div className="text-[#5E3B28] text-mint-xs sm:text-mint-sm mt-1 leading-snug break-words">
                    {book.hinglishTitle}
                  </div>
                </div>
              </div>

              {/* Right Block: Desktop Arabic Title + Chevron */}
              <div className="hidden sm:flex items-center justify-end gap-3 sm:gap-4 min-w-0">
                <div
                  className="font-arabic text-lg sm:text-xl text-[#5E3B28] font-bold leading-relaxed text-right min-w-0 flex-1 break-words"
                  dir="rtl"
                >
                  {book.arabicTitle}
                </div>
                <div className="text-[#B99A5B] text-lg sm:text-xl group-hover:translate-x-1 transition-transform shrink-0">
                  →
                </div>
              </div>
              <div className="sm:hidden text-[#B99A5B] text-lg group-hover:translate-x-1 transition-transform shrink-0">
                →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
