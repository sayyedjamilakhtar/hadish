import Link from "next/link";
import { getAllBooks } from "@/lib/data";

export const metadata = {
  title: "Sahih al-Bukhari — Hadish",
  description: "Sahih al-Bukhari ke tamam 94 sections aur 7563 hadiths Urdu (Hinglish) aur English mein.",
};

export default function BukhariPage() {
  const books = getAllBooks();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Sahih al-Bukhari</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Sahih al-Bukhari
        </h1>
        <div className="text-2xl font-amiri text-emerald-800 mt-1" dir="rtl">
          صحيح البخاري
        </div>
        <p className="text-gray-600 mt-3 leading-relaxed max-w-2xl">
          Imam Muhammad al-Bukhari (رحمه الله) ki mukammal kitaab. Isme{" "}
          <strong>{books.length} sections / mauzuaat</strong> hain aur lagbhag{" "}
          <strong>
            {books.reduce((s, b) => s + b.hadithCount, 0).toLocaleString()}{" "}
            hadiths
          </strong>{" "}
          darj hain.
        </p>
      </div>

      {/* Sections list */}
      <div className="space-y-2">
        {books.map((book) => (
          <Link
            key={book.num}
            href={`/bukhari/${book.num}`}
            className="book-item flex items-center gap-4 bg-white hover:bg-emerald-50/70 border border-gray-200 hover:border-emerald-300 rounded-xl px-4 py-3 transition-all group shadow-2xs"
          >
            {/* Section number badge */}
            <div className="book-num w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm flex-shrink-0 transition-colors">
              {book.num}
            </div>

            {/* Section info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-semibold text-gray-900 group-hover:text-emerald-800 transition-colors">
                  {book.title}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {book.hadithCount} Hadiths
                </span>
              </div>
              <div className="text-emerald-800 font-amiri text-base leading-tight mt-0.5" dir="rtl">
                {book.arabicTitle}
              </div>
              <div className="text-gray-500 text-sm mt-0.5">
                {book.hinglishTitle}
              </div>
            </div>

            <div className="text-gray-400 group-hover:text-emerald-600 transition-colors text-lg">
              →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
