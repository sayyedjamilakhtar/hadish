import VocabProgressClient from "@/components/VocabProgressClient";
import { getAllVocabWords } from "@/lib/vocabs";

export const metadata = {
  title: "Learning Progress & 600-Word Grid — The Quranic Wordbook | Hadish",
  description:
    "Track your Quranic vocabulary streak, weekly study activity, 600-word completion grid, and settings.",
};

export default function VocabProgressPage() {
  const words = getAllVocabWords();
  return <VocabProgressClient words={words} />;
}

