import Link from "next/link";
import { getAllBooks } from "@/lib/data";

export default function HomePage() {
  const books = getAllBooks();
  const totalHadiths = books.reduce((sum, b) => sum + b.hadithCount, 0);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="text-center py-12 bg-gradient-to-br from-emerald-800 to-emerald-600 rounded-2xl text-white shadow-xl px-6">
        <div className="text-5xl mb-4">🕌</div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-3">
          Hadish
        </h1>
        <p className="text-emerald-100 text-lg sm:text-xl mb-2 font-amiri">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <p className="text-emerald-200 text-lg max-w-2xl mx-auto leading-relaxed">
          Sahih al-Bukhari ke hadiths — aasaan Hinglish mein. Bacchon se lekar
          buzurgon tak, sabke liye samajhna aasaan ho.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          <div className="bg-white/20 rounded-xl px-6 py-3">
            <div className="text-3xl font-bold">{books.length}</div>
            <div className="text-emerald-200">Kitabein</div>
          </div>
          <div className="bg-white/20 rounded-xl px-6 py-3">
            <div className="text-3xl font-bold">{totalHadiths.toLocaleString()}</div>
            <div className="text-emerald-200">Hadiths</div>
          </div>
          <div className="bg-white/20 rounded-xl px-6 py-3">
            <div className="text-3xl font-bold">1</div>
            <div className="text-emerald-200">Collections</div>
          </div>
        </div>
        <Link
          href="/bukhari"
          className="mt-8 inline-block bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-colors text-lg"
        >
          Padhna Shuru Karo →
        </Link>
      </section>

      {/* Collection card */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          📚 Hadith Collections
        </h2>
        <Link href="/bukhari" className="block group">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 flex items-center gap-6">
            <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center text-3xl flex-shrink-0">
              📖
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                Sahih al-Bukhari
              </div>
              <div className="text-emerald-700 font-amiri text-lg">
                صحيح البخاري
              </div>
              <div className="text-gray-500 text-sm mt-1">
                Imam Muhammad al-Bukhari — {books.length} Kitabein •{" "}
                {totalHadiths.toLocaleString()} Hadiths
              </div>
            </div>
            <div className="text-emerald-600 text-2xl group-hover:translate-x-1 transition-transform">
              →
            </div>
          </div>
        </Link>
      </section>

      {/* About */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-amber-800 mb-3">
          🌟 Yeh Website Kyun Bani?
        </h2>
        <p className="text-amber-900 leading-relaxed">
          Bahut se log hadiths padhna chahte hain lekin Arabic ya mushkil
          English samajh nahi paate. Humne yeh website banaayi hai taake
          Sahih al-Bukhari ke hadiths aasaan Hinglish mein, seedhi baat aur
          bacchon ke liye bhi samajhne wali zabaan mein mil sakein. Har hadith
          ke saath uska matlab bhi diya gaya hai.
        </p>
      </section>
    </div>
  );
}
