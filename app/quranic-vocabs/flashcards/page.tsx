import VocabFlashcardsClient from "@/components/VocabFlashcardsClient";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";

export const metadata = {
  title: "Flashcards & Quiz — Quranic Vocabs | Hadish",
  description:
    "Quran ke sabse zyada repeat hone wale alfaaz flashcards aur quick quiz ke zariye yaad karein.",
};

export default function VocabFlashcardsPage() {
  const categories = getVocabCategories();
  const words = getAllVocabWords();

  return <VocabFlashcardsClient categories={categories} words={words} />;
}

