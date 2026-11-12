import VocabBookmarksClient from "@/components/VocabBookmarksClient";
import { getAllVocabWords } from "@/lib/vocabs";

export const metadata = {
  title: "My Bookmarks & Notes — The Quranic Wordbook | Hadish",
  description:
    "View your bookmarked Quranic words, saved book pages, custom vocabulary collections, and personal study notes.",
};

export default function VocabBookmarksPage() {
  const words = getAllVocabWords();
  return <VocabBookmarksClient words={words} />;
}

