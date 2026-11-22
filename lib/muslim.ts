import { Book, BookData } from "@/types";
import muslimIndex from "@/data/muslim/index.json";

export function getAllMuslimBooks(): Book[] {
  return muslimIndex as Book[];
}

export function getCanonicalMuslimBooks(): Book[] {
  return (muslimIndex as Book[]).filter((b) => !b.isIntroduction && b.num > 0);
}

export function getMuslimIntroduction(): Book | undefined {
  return (muslimIndex as Book[]).find((b) => b.isIntroduction || b.num === 0);
}

export function getMuslimBook(bookNum: number | string): Book | undefined {
  if (bookNum === "introduction" || bookNum === 0 || bookNum === "0") {
    return (muslimIndex as Book[]).find((b) => b.isIntroduction || b.num === 0);
  }
  return (muslimIndex as Book[]).find((b) => b.num === Number(bookNum));
}

export async function getMuslimBookData(bookNum: number | string): Promise<BookData | null> {
  try {
    const num =
      bookNum === "introduction" || bookNum === 0 || bookNum === "0"
        ? 0
        : Number(bookNum);
    const data = await import(`@/data/muslim/book-${num}.json`);
    return data.default as BookData;
  } catch {
    return null;
  }
}

