import VocabPrintClient from "@/components/VocabPrintClient";
import { getAllVocabWords, getVocabCategories } from "@/lib/vocabs";

export const metadata = {
  title: "Print / Save PDF — Quranic Vocabs | Hadish",
  description:
    "Printable A4 PDF study sheet of the most repeated Quranic Arabic words with Hinglish and English meanings.",
};

export default function VocabPrintPage() {
  const categories = getVocabCategories();
  const words = getAllVocabWords();

  return <VocabPrintClient categories={categories} words={words} />;
}

