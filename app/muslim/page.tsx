import Link from "next/link";
import { getAllMuslimBooks } from "@/lib/muslim";

export const metadata = {
  title: "Sahih Muslim — HayatSpace",
  description: "Sahih Muslim ke tamam 57 sections aur 7,459 hadiths Urdu (Hinglish) aur English mein.",
};

export default function MuslimPage() {
  const books = getAllMuslimBooks();

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-1 sm:px-0 pb-16">
      {/* Header & Breadcrumb */}
      <div>
        <nav className="flex items-center gap-2 text-mint-sm text-[#5E3B28] mb-2" aria-label="Breadcrumb">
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
        <div className="font-arabic text-xl sm:text-2xl text-[#5E3B28] mt-0.5 font-bold" dir="rtl">
          صحيح مسلم
        </div>
        <p className="text-mint-base text-[#000000]/80 mt-2 leading-relaxed max-w-3xl">
          Imam Muslim ibn al-Hajjaj al-Naysaburi (رحمه الله) ki azeem tareen kitaab. Isme{" "}
          <strong>{books.length} kitabein (sections)</strong> hain aur kul{" "}
          <strong>
            {books.reduce((s, b) => s + b.hadithCount, 0).toLocaleString()}{" "}
            hadiths
          </strong>{" "}
          darj hain.
        </p>
      </div>

      {/* Responsive Slim Sections List */}
      <div className="space-y-2.5">
        {books.map((book) => (
          <Link
            key={book.num}
            href={`/muslim/${book.num}`}
            className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-2 items-center gap-3 sm:gap-4 bg-[#FFFFFF] hover:bg-[#F9F2EA] border border-[#53542F]/15 hover:border-[#53542F] rounded-[16px] px-3.5 sm:px-5 py-3 transition-all group shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
          >
            {/* Left Block: Number Badge + Content */}
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              {/* Section number badge */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] bg-[#53542F] text-[#F9F2EA] flex items-center justify-center font-bold text-mint-xs sm:text-mint-sm flex-shrink-0 transition-colors shadow-xs">
                {book.num}
              </div>

              {/* Title, Arabic (on mobile), & Hinglish subtitle */}
              <div className="min-w-0 flex-1 break-words">
                {/* English Title + Count badge */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif-mint text-lg sm:text-2xl text-[#000000] group-hover:text-[#53542F] transition-colors font-normal leading-snug sm:leading-tight break-words">
                    {book.title}
                  </span>
                  <span className="text-mint-xs text-[#53542F] bg-[#F9F2EA] border border-[#53542F]/20 px-2 py-0.5 rounded-[999px] font-medium leading-none shrink-0">
                    {book.hadithCount} hadiths
                  </span>
                </div>

                {/* Mobile-only Arabic title */}
                <div className="sm:hidden font-arabic text-base text-[#5E3B28] font-bold leading-relaxed text-right mt-1 min-w-0 break-words" dir="rtl">
                  {book.arabicTitle}
                </div>

                {/* Hinglish subtitle */}
                <div className="text-[#5E3B28] text-mint-xs sm:text-mint-sm mt-2 leading-snug break-words">
                  {book.hinglishTitle}
                </div>
              </div>
            </div>

            {/* Right Block: Desktop Arabic Title + Chevron */}
            <div className="hidden sm:flex items-center justify-end gap-3 sm:gap-4 min-w-0">
              {/* Arabic title on desktop/tablet only */}
              <div className="font-arabic text-lg sm:text-xl text-[#5E3B28] font-bold leading-relaxed text-right min-w-0 flex-1 break-words" dir="rtl">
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
  );
}
