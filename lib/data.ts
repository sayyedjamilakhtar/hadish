import { Book, BookData } from "@/types";
import booksIndex from "@/data/bukhari/index.json";

export function getAllBooks(): Book[] {
  return booksIndex as Book[];
}

export function getBook(bookNum: number): Book | undefined {
  return (booksIndex as Book[]).find((b) => b.num === bookNum);
}

export async function getBookData(bookNum: number): Promise<BookData | null> {
  try {
    const data = await import(`@/data/bukhari/book-${bookNum}.json`);
    return data.default as BookData;
  } catch {
    return null;
  }
}

