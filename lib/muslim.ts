import { Book, BookData } from "@/types";
import muslimIndex from "@/data/muslim/index.json";

export function getAllMuslimBooks(): Book[] {
  return muslimIndex as Book[];
}

export function getMuslimBook(bookNum: number): Book | undefined {
  return (muslimIndex as Book[]).find((b) => b.num === bookNum);
}

export async function getMuslimBookData(bookNum: number): Promise<BookData | null> {
  try {
    const data = await import(`@/data/muslim/book-${bookNum}.json`);
    return data.default as BookData;
  } catch {
    return null;
  }
}
