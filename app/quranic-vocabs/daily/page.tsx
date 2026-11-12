import VocabDailyClient from "@/components/VocabDailyClient";
import { getAllVocabWords } from "@/lib/vocabs";

export const metadata = {
  title: "Daily Learning — The Quranic Wordbook | Hadish",
  description:
    "Learn Quranic vocabulary daily with guided Arabic, Roman Urdu (Hinglish), English meanings, Quranic examples, and daily goal tracking.",
};

export default function VocabDailyPage() {
  const words = getAllVocabWords();
  return <VocabDailyClient words={words} />;
}

