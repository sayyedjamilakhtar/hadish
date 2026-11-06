import Link from "next/link";
import { getAllBooks, getBookData } from "@/lib/data";
import { notFound } from "next/navigation";
import BookView from "@/components/BookView";

interface Props {
  params: Promise<{ bookNum: string }>;
}

export async function generateStaticParams() {
  const books = getAllBooks();
  return books.map((b) => ({ bookNum: String(b.num) }));
}

export async function generateMetadata({ params }: Props) {
  const { bookNum } = await params;
  const data = await getBookData(Number(bookNum));
  if (!data) return { title: "Book Not Found" };
  return {
    title: `Book ${bookNum}: ${data.title} — Sahih al-Bukhari | Hadish`,
    description: `Read Sahih al-Bukhari Book ${bookNum} (${data.arabicTitle}) with seamless Urdu (Hinglish) and English translation.`,
  };
}

export default async function BookPage({ params }: Props) {
  const { bookNum } = await params;
  const num = Number(bookNum);
  const data = await getBookData(num);
  const allBooks = getAllBooks();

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
          href="/bukhari"
          className="mt-6 inline-block text-[#0000EE] hover:underline font-semibold text-mint-sm focus-visible:outline-2 focus-visible:outline-[#0000EE] focus-visible:outline-offset-2 rounded-[10px] px-2 py-1"
        >
          ← Tamam kitabon ki list
        </Link>
      </div>
    );
  }

  const prevBook = allBooks.find((b) => b.num === num - 1);
  const nextBook = allBooks.find((b) => b.num === num + 1);

  return <BookView data={data} prevBook={prevBook} nextBook={nextBook} />;
}
