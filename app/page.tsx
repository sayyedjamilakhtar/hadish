import Link from "next/link";
import { getAllBooks } from "@/lib/data";
import { getAllVocabWords, getVocabCategories, VOCAB_TARGET_TOTAL } from "@/lib/vocabs";

export default function HomePage() {
  const books = getAllBooks();
  const totalHadiths = books.reduce((sum, b) => sum + b.hadithCount, 0);
  const vocabWords = getAllVocabWords();
  const vocabCategories = getVocabCategories();

  return (
    <div className="space-y-12">
      {/* Hero section */}
      <section className="text-center py-12 px-6 bg-[#53542F] text-[#F9F2EA] rounded-[24px] shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px,rgba(0,0,0,0.08)_0px_2px_6px_0px,rgba(0,0,0,0.06)_0px_6px_16px_0px]">
        <div className="w-12 h-12 rounded-[50%] bg-[#F9F2EA] text-[#53542F] mx-auto flex items-center justify-center font-bold text-xl mb-4 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
          ح
        </div>
        <h1 className="font-serif-mint text-4xl sm:text-3xl text-[#FFFFFF] font-normal mb-2">
          Hadish
        </h1>
        <p className="font-arabic text-2xl text-[#F9F2EA] mb-3" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <p className="text-mint-lg text-[#F9F2EA]/90 max-w-2xl mx-auto leading-relaxed">
          Sahih al-Bukhari ke authentic hadiths seedhi aur aasaan Hinglish mein — har umr ke padhne walon ke liye samajhna aasaan.
        </p>

        {/* Stats grid */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6 text-mint-sm">
          <div className="bg-[#6C6E3D] rounded-[16px] px-6 py-4 border border-[#F9F2EA]/20 min-w-[135px]">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">{books.length}</div>
            <div className="text-[#F9F2EA] text-mint-sm mt-1">Kitabein</div>
          </div>
          <div className="bg-[#6C6E3D] rounded-[16px] px-6 py-4 border border-[#F9F2EA]/20 min-w-[135px]">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">{totalHadiths.toLocaleString()}</div>
            <div className="text-[#F9F2EA] text-mint-sm mt-1">Hadiths</div>
          </div>
          <div className="bg-[#6C6E3D] rounded-[16px] px-6 py-4 border border-[#F9F2EA]/20 min-w-[135px]">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">1</div>
            <div className="text-[#F9F2EA] text-mint-sm mt-1">Collection</div>
          </div>
        </div>

        {/* Primary CTA button */}
        <div className="mt-8">
          <Link
            href="/bukhari"
            className="inline-block bg-[#F9F2EA] hover:bg-[#FFFFFF] text-[#53542F] font-semibold px-8 py-3 rounded-[999px] text-mint-base shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px] transition-all focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 active:translate-y-0.5"
          >
            Padhna shuru karein →
          </Link>
        </div>
      </section>

      {/* Collection card section */}
      <section id="books" className="scroll-mt-24">
        <h2 className="font-serif-mint text-mint-xl text-[#000000] mb-6">
          Hadith collections
        </h2>
        <div className="space-y-4">
          <Link
            href="/bukhari"
            className="block group rounded-[16px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
          >
            <div className="bg-[#FFFFFF] rounded-[16px] border border-[#53542F]/20 hover:border-[#53542F] hover:bg-[#F9F2EA]/40 transition-all p-6 sm:p-8 flex items-center gap-6 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
              <div className="w-16 h-16 rounded-[16px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#53542F] flex items-center justify-center font-serif-mint text-2xl font-bold flex-shrink-0">
                ص
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-serif-mint text-2xl sm:text-3xl text-[#000000] group-hover:text-[#53542F] transition-colors font-normal">
                  Sahih al-Bukhari
                </div>
                <div className="font-arabic text-[#5E3B28] text-xl mt-0.5" dir="rtl">
                  صحيح البخاري
                </div>
                <div className="text-[#5E3B28] text-mint-sm mt-1">
                  Imam Muhammad al-Bukhari &bull; {books.length} kitabein &bull;{" "}
                  {totalHadiths.toLocaleString()} hadiths
                </div>
              </div>
              <div className="text-[#B99A5B] text-2xl group-hover:translate-x-1 transition-transform">
                →
              </div>
            </div>
          </Link>

          <div
            aria-disabled="true"
            className="bg-[#F9F2EA]/50 rounded-[16px] border border-[#53542F]/15 p-6 sm:p-8 flex items-center gap-6 opacity-85 cursor-default select-none"
          >
            <div className="w-16 h-16 rounded-[16px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#5E3B28]/70 flex items-center justify-center font-serif-mint text-2xl font-bold flex-shrink-0">
              م
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-serif-mint text-2xl sm:text-3xl text-[#5E3B28] font-normal">
                Sahih Muslim
              </div>
              <div className="font-arabic text-[#5E3B28]/80 text-xl mt-0.5" dir="rtl">
                صحيح مسلم
              </div>
              <div className="text-[#5E3B28]/80 text-mint-sm mt-1">
                Imam Muslim bin al-Hajjaj
              </div>
            </div>
            <span className="shrink-0 rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 text-[#5E3B28] text-mint-xs font-semibold px-3.5 py-1.5 whitespace-nowrap">
              Coming Soon
            </span>
          </div>
        </div>
      </section>

      {/* Quranic Vocabs section */}
      <section>
        <h2 className="font-serif-mint text-mint-xl text-[#000000] mb-6">
          Quranic Vocabs
        </h2>
        <Link
          href="/quranic-vocabs"
          className="block group rounded-[16px] focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2"
        >
          <div className="bg-[#F9F2EA]/70 rounded-[16px] border border-[#53542F]/25 hover:border-[#53542F] hover:bg-[#F9F2EA] transition-all p-6 sm:p-8 flex items-center gap-6 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
            <div className="w-16 h-16 rounded-[16px] bg-[#53542F] text-[#F9F2EA] flex items-center justify-center font-arabic text-2xl font-bold flex-shrink-0">
              ق
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-serif-mint text-2xl sm:text-3xl text-[#000000] group-hover:text-[#53542F] transition-colors font-normal">
                  Top Repeated Words in the Quran
                </span>
                <span className="rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/20 text-[#53542F] text-mint-xs font-semibold px-3 py-0.5">
                  Top {vocabWords.length} / {VOCAB_TARGET_TOTAL}
                </span>
              </div>
              <div className="font-arabic text-[#5E3B28] text-xl mt-0.5" dir="rtl">
                أَشْهَرُ كَلِمَاتِ الْقُرْآنِ الْكَرِيمِ
              </div>
              <div className="text-[#5E3B28] text-mint-sm mt-1">
                {vocabCategories.length} Categories &bull; Hinglish &amp; English meanings &bull; Flashcards &amp; Print PDF
              </div>
            </div>
            <div className="text-[#B99A5B] text-2xl group-hover:translate-x-1 transition-transform">
              →
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
