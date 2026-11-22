import Link from "next/link";
import { getAllMuslimBooks, getMuslimBookData } from "@/lib/muslim";
import { notFound } from "next/navigation";
import BookView from "@/components/BookView";

interface Props {
  params: Promise<{ bookNum: string }>;
}

export async function generateStaticParams() {
  const books = getAllMuslimBooks();
  const params = books.map((b) => ({ bookNum: String(b.num) }));
  // Add direct "introduction" URL alias (matches https://sunnah.com/muslim/introduction)
  params.push({ bookNum: "introduction" });
  return params;
}

export async function generateMetadata({ params }: Props) {
  const { bookNum } = await params;
  const isIntro = bookNum === "introduction" || bookNum === "0";
  const num = isIntro ? 0 : Number(bookNum);
  const data = await getMuslimBookData(num);
  if (!data) return { title: "Book Not Found — Sahih Muslim" };

  if (isIntro || data.isIntroduction || num === 0) {
    return {
      title: "Al-Muqaddimah (Introduction) — Sahih Muslim | HayatSpace",
      description:
        "Imam Muslim's foundational Introduction (Al-Muqaddimah) on Hadith methodology, verification of isnad, and narrator reliability in Arabic, Hinglish, and English.",
    };
  }

  return {
    title: `Book ${num}: ${data.title} — Sahih Muslim | HayatSpace`,
    description: `Read Sahih Muslim Book ${num} (${data.arabicTitle}) with authentic Arabic, Urdu (Hinglish), and English translation.`,
  };
}

export default async function MuslimBookPage({ params }: Props) {
  const { bookNum } = await params;
  const isIntro = bookNum === "introduction" || bookNum === "0";
  const num = isIntro ? 0 : Number(bookNum);
  const data = await getMuslimBookData(num);
  const allBooks = getAllMuslimBooks();

  if (!data) {
    const book = allBooks.find((b) => b.num === num);
    if (!book) notFound();
    return (
      <div className="text-center py-20 bg-[#F9F2EA] rounded-[24px] border border-[#53542F]/20 shadow-[rgba(0,0,0,0.12)_0px_1px_2px_0px]">
        <div className="w-12 h-12 rounded-[50%] bg-[#53542F] text-[#F9F2EA] mx-auto flex items-center justify-center font-bold text-xl mb-3">
          📖
        </div>
        <h1 className="font-serif-mint text-mint-xl text-[#000000] mb-1 font-normal">
          Book {num}: {book.title}
        </h1>
        <div className="font-arabic text-xl text-[#5E3B28] mb-4" dir="rtl">
          {book.arabicTitle}
        </div>
        <p className="text-mint-sm text-[#000000]/80 max-w-md mx-auto leading-relaxed">
          Yeh kitaab jald hi Sunnah.com ke exact sequence ke mutabiq Urdu aur English mein shamil ki jayegi — Insha-Allah!
        </p>
        <Link
          href="/muslim"
          className="mt-6 inline-block text-[#B99A5B] hover:underline font-semibold text-mint-sm focus-visible:outline-2 focus-visible:outline-[#B99A5B] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
        >
          ← Tamam kitabon ki list
        </Link>
      </div>
    );
  }

  // Authentic Hadith Book Navigation:
  // - Introduction (num === 0): Prev is undefined, Next is Book 1 (Faith)
  // - Book 1 (num === 1): Prev is Introduction (num: 0), Next is Book 2 (Purification)
  // - Book 56 (num === 56): Prev is Book 55, Next is undefined
  const prevBook =
    num === 0
      ? undefined
      : allBooks.find((b) => b.num === num - 1);
  const nextBook =
    num === 56
      ? undefined
      : allBooks.find((b) => b.num === num + 1);

  return (
    <BookView
      data={data}
      prevBook={prevBook}
      nextBook={nextBook}
      collectionSlug="muslim"
      collectionName="Sahih Muslim"
    />
  );
}
