import { getAllBooks } from "@/lib/data";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";
import HomePageClient from "@/components/home/HomePageClient";

export default function HomePage() {
  const books = getAllBooks();
  const vocabWords = getAllVocabWords();
  const vocabCategories = getVocabCategories();

  return (
    <HomePageClient
      books={books}
      vocabWords={vocabWords}
      vocabCategories={vocabCategories}
    />
  );
}
