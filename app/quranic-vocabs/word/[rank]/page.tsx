import { notFound } from "next/navigation";
import VocabWordDetailClient from "@/components/VocabWordDetailClient";
import {
  getAllVocabWords,
  getRelatedVocabWords,
  getVocabCategory,
  getVocabWordByRank,
} from "@/lib/vocabs";

interface Props {
  params: Promise<{ rank: string }>;
}

export async function generateStaticParams() {
  return getAllVocabWords().map((w) => ({ rank: String(w.rank) }));
}

export async function generateMetadata({ params }: Props) {
  const { rank } = await params;
  const word = getVocabWordByRank(Number(rank));
  if (!word) return { title: "Word Not Found | Hadish" };
  return {
    title: `${word.arabic} (${word.transliteration}) — ${word.englishMeaning} | The Quranic Wordbook`,
    description: `${word.transliteration}: ${word.englishMeaning} / ${word.hinglishMeaning}. Quranic example: ${word.exampleRef}.`,
  };
}

export default async function VocabWordDetailPage({ params }: Props) {
  const { rank } = await params;
  const numRank = Number(rank);
  const word = getVocabWordByRank(numRank);
  if (!word) notFound();

  const category = getVocabCategory(word.categorySlug);
  const relatedWords = getRelatedVocabWords(word);
  const prevWord = getVocabWordByRank(numRank - 1);
  const nextWord = getVocabWordByRank(numRank + 1);

  return (
    <VocabWordDetailClient
      word={word}
      category={category}
      relatedWords={relatedWords}
      prevWord={prevWord}
      nextWord={nextWord}
    />
  );
}

