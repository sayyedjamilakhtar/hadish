import { VocabCategory, VocabWord } from "@/types";
import categoriesData from "@/data/quranic-vocabs/categories.json";
import wordsData from "@/data/quranic-vocabs/words.json";

export const VOCAB_TARGET_TOTAL = 600;
export const VOCAB_MEMORIZED_STORAGE_KEY = "hadish_vocabs_memorized";

export function getAllVocabWords(): VocabWord[] {
  return wordsData as VocabWord[];
}

export function getVocabCategories(): VocabCategory[] {
  const words = getAllVocabWords();
  const countMap = new Map<string, number>();

  for (const w of words) {
    countMap.set(w.categorySlug, (countMap.get(w.categorySlug) ?? 0) + 1);
  }

  return (categoriesData as VocabCategory[]).map((cat) => ({
    ...cat,
    wordCount: countMap.get(cat.slug) ?? 0,
  }));
}

export function getVocabCategory(slug: string): VocabCategory | undefined {
  return getVocabCategories().find((c) => c.slug === slug);
}

export function getVocabWordsByCategory(slug: string): VocabWord[] {
  return getAllVocabWords().filter((w) => w.categorySlug === slug);
}

export function getVocabWordByRank(rank: number): VocabWord | undefined {
  return getAllVocabWords().find((w) => w.rank === rank);
}

export function getRelatedVocabWords(word: VocabWord): VocabWord[] {
  const all = getAllVocabWords();
  if (word.root) {
    const sameRoot = all.filter((w) => w.rank !== word.rank && w.root === word.root);
    if (sameRoot.length > 0) return sameRoot.slice(0, 6);
  }
  return all
    .filter((w) => w.rank !== word.rank && w.categorySlug === word.categorySlug)
    .slice(0, 4);
}

