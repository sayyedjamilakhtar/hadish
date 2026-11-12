import VocabsHubClient from "@/components/VocabsHubClient";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";

export const metadata = {
  title: "The Quranic Wordbook — Top 600 Repeated Words | Hadish",
  description:
    "Quran ke sabse zyada repeat hone wale 600 aham alfaaz 12 aasaan chapters, Hinglish aur English meanings, roots, examples, flashcards aur printable PDF ke saath.",
};

export default function QuranicVocabsPage() {
  const categories = getVocabCategories();
  const words = getAllVocabWords();

  return <VocabsHubClient categories={categories} words={words} />;
}

