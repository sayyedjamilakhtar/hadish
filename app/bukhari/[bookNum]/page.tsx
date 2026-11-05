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
      <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
        <div className="text-5xl mb-3">📖</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          Book {num}: {book.title}
        </h1>
        <div className="text-xl font-amiri text-emerald-800 mb-4" dir="rtl">
          {book.arabicTitle}
        </div>
        <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
          Yeh kitab jald hi Sunnah.com ke exact sequence ke mutabiq Urdu aur English mein jodi jayegi — Inshallah!
        </p>
        <Link
          href="/bukhari"
          className="mt-6 inline-block text-emerald-700 hover:text-emerald-800 font-semibold text-sm underline"
        >
          ← Tamam Kitabon ki List
        </Link>
      </div>
    );
  }

  const prevBook = allBooks.find((b) => b.num === num - 1);
  const nextBook = allBooks.find((b) => b.num === num + 1);

  return <BookView data={data} prevBook={prevBook} nextBook={nextBook} />;
}
