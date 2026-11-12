import VocabRevisionClient from "@/components/VocabRevisionClient";
import { getAllVocabWords } from "@/lib/vocabs";

export const metadata = {
  title: "Spaced Revision — The Quranic Wordbook | Hadish",
  description:
    "Review due Quranic vocabulary words using spaced repetition intervals (10 min, 1 day, 3 days, 7 days).",
};

export default function VocabRevisionPage() {
  const words = getAllVocabWords();
  return <VocabRevisionClient words={words} />;
}

