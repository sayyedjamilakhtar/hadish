import Link from "next/link";
import { getAllBooks } from "@/lib/data";
import { getAllMuslimBooks } from "@/lib/muslim";

export const metadata = {
  title: "Hadith Collections — HayatSpace",
  description:
    "Explore authentic Hadith collections including Sahih al-Bukhari and major canonical compilations with English and Hinglish commentary.",
};

interface HadithCollectionInfo {
  id: string;
  title: string;
  arabicTitle: string;
  compiler: string;
  compilerDates: string;
  hadithCount: string;
  sectionsCount: string;
  description: string;
  isAvailable: boolean;
  href?: string;
  badge: string;
}

export default function HadithIndexPage() {
  const bukhariBooks = getAllBooks();
  const totalBukhariHadiths = bukhariBooks.reduce(
    (sum, b) => sum + b.hadithCount,
    0
  );

  const muslimBooks = getAllMuslimBooks();
  const totalMuslimHadiths = muslimBooks.reduce(
    (sum, b) => sum + b.hadithCount,
    0
  );

  const collections: HadithCollectionInfo[] = [
    {
      id: "bukhari",
      title: "Sahih al-Bukhari",
      arabicTitle: "صحيح البخاري",
      compiler: "Imam Muhammad bin Ismail al-Bukhari",
      compilerDates: "194–256 AH",
      hadithCount: `${totalBukhariHadiths.toLocaleString()} Hadiths`,
      sectionsCount: `${bukhariBooks.length} Books`,
      description:
        "Universally recognized as the most authentic Islamic book after the Holy Quran. Contains verified narrations, authentic chains of transmission, and side-by-side English and Hinglish commentary across all 94 sections.",
      isAvailable: true,
      href: "/bukhari",
      badge: "Available Now",
    },
    {
      id: "muslim",
      title: "Sahih Muslim",
      arabicTitle: "صحيح مسلم",
      compiler: "Imam Muslim bin al-Hajjaj",
      compilerDates: "204–261 AH",
      hadithCount: `${totalMuslimHadiths.toLocaleString()} Hadiths`,
      sectionsCount: `${muslimBooks.length} Books`,
      description:
        "The second canonical compilation of Sahih traditions, celebrated worldwide for its strict thematic arrangement, precise textual integrity, and unbroken chains of transmission.",
      isAvailable: true,
      href: "/muslim",
      badge: "Available Now",
    },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto px-1 sm:px-0 pb-16">
      {/* Breadcrumb & Editorial Header */}
      <div>
        <nav
          className="flex items-center gap-2 text-mint-sm text-[#5E3B28] mb-3"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="hover:text-[#B99A5B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B99A5B] rounded-[8px] px-1"
          >
            Home
          </Link>
          <span>/</span>
          <span className="text-[#000000] font-medium">Hadith Collections</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E8DFC8]">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#B99A5B] uppercase block mb-1">
              THE PROPHETIC TRADITION
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#24251D] font-normal tracking-tight">
              Hadith Collections
            </h1>
            <div className="font-arabic text-xl sm:text-2xl text-[#5E3B28] font-bold mt-1" dir="rtl">
              كُتُبُ الْحَدِيثِ الشَّرِيفِ
            </div>
            <p className="text-sm sm:text-base text-[#77766D] mt-3 leading-relaxed max-w-2xl">
              Explore authentic collections of the Prophetic traditions (Ahadith). Access verified collections with parallel English and Hinglish commentary, authentic chains, and chapter navigation.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8DFC8] text-[#53542F] shadow-2xs">
              2 Active Collections &bull; Verified Sahihayn
            </span>
          </div>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {collections.map((col) => {
          if (col.isAvailable && col.href) {
            return (
              <Link
                key={col.id}
                href={col.href}
                className="group bg-[#FFFFFF] hover:bg-[#F9F2EA]/40 rounded-[20px] p-6 sm:p-7 border border-[#53542F]/25 hover:border-[#53542F] transition-all shadow-xs hover:shadow-md flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#B99A5B]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-[14px] bg-[#F9F2EA] border border-[#53542F]/20 text-[#53542F] flex items-center justify-center font-serif text-2xl font-bold shrink-0">
                      ص
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#53542F] text-[#F9F2EA] shadow-2xs">
                      {col.badge}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl text-[#24251D] group-hover:text-[#53542F] transition-colors leading-snug">
                    {col.title}
                  </h2>
                  <div className="font-arabic text-xl text-[#5E3B28] font-bold mt-1" dir="rtl">
                    {col.arabicTitle}
                  </div>

                  <div className="text-xs font-medium text-[#77766D] mt-2">
                    {col.compiler} ({col.compilerDates})
                  </div>

                  <p className="text-xs sm:text-sm text-[#77766D] mt-3 leading-relaxed">
                    {col.description}
                  </p>

                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#53542F] mt-4 pt-3 border-t border-[#E8DFC8]/60">
                    <span className="bg-[#F9F2EA] px-2.5 py-1 rounded-md border border-[#E8DFC8]">
                      {col.sectionsCount}
                    </span>
                    <span className="bg-[#F9F2EA] px-2.5 py-1 rounded-md border border-[#E8DFC8]">
                      {col.hadithCount}
                    </span>
                    <span className="bg-[#F9F2EA] px-2.5 py-1 rounded-md border border-[#E8DFC8]">
                      Urdu &amp; English
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8DFC8] flex items-center justify-between text-sm font-semibold text-[#53542F] group-hover:text-[#B99A5B] transition-colors">
                  <span>Explore {col.title}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            );
          }

          return (
            <div
              key={col.id}
              className="bg-[#FFFFFF]/70 rounded-[20px] p-6 sm:p-7 border border-[#E8DFC8] shadow-2xs flex flex-col justify-between opacity-85 select-none"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-12 h-12 rounded-[14px] bg-[#F9F2EA] border border-[#53542F]/15 text-[#77766D] flex items-center justify-center font-serif text-2xl font-bold shrink-0">
                    {col.arabicTitle.charAt(0)}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F9F2EA] text-[#77766D] border border-[#E8DFC8]">
                    {col.badge}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#24251D] leading-snug">
                  {col.title}
                </h2>
                <div className="font-arabic text-xl text-[#5E3B28]/80 font-bold mt-1" dir="rtl">
                  {col.arabicTitle}
                </div>

                <div className="text-xs font-medium text-[#77766D] mt-2">
                  {col.compiler} ({col.compilerDates})
                </div>

                <p className="text-xs sm:text-sm text-[#77766D] mt-3 leading-relaxed">
                  {col.description}
                </p>

                <div className="flex flex-wrap gap-2 text-xs font-medium text-[#77766D] mt-4 pt-3 border-t border-[#E8DFC8]/60">
                  <span className="bg-[#F9F2EA] px-2.5 py-1 rounded-md border border-[#E8DFC8]">
                    {col.sectionsCount}
                  </span>
                  <span className="bg-[#F9F2EA] px-2.5 py-1 rounded-md border border-[#E8DFC8]">
                    {col.hadithCount}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8DFC8] flex items-center justify-between text-xs text-[#77766D] font-medium">
                <span>In Editorial Development</span>
                <span>✦</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editorial Methodology Note */}
      <div className="bg-[#F9F2EA] rounded-[20px] p-6 sm:p-8 border border-[#E8DFC8] text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#B99A5B]">
          EDITORIAL RIGOR &bull; RESEARCH METHODOLOGY
        </span>
        <h3 className="font-serif text-xl sm:text-2xl text-[#24251D]">
          Preserving the Authentic Heritage of Sunnah
        </h3>
        <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
          Every Hadith text on HayatSpace is cross-referenced with established classical editions, checked for authenticity of chains, and rendered into plain, respectful Hinglish alongside English to make prophetic guidance genuinely accessible for contemporary learners.
        </p>
      </div>
    </div>
  );
}

