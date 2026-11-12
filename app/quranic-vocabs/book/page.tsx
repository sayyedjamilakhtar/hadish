import VocabBookReaderClient from "@/components/VocabBookReaderClient";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";

export const metadata = {
  title: "Read the Wordbook — The Quranic Wordbook | Hadish",
  description:
    "Read The Quranic Wordbook like a structured interactive digital Islamic book with Arabic roots, chapters, bookmarks, highlighting, and self-checks.",
};

export default function VocabBookReaderPage() {
  const categories = getVocabCategories();
  const words = getAllVocabWords();

  return <VocabBookReaderClient categories={categories} words={words} />;
}

