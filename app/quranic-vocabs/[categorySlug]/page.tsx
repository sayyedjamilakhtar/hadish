import { notFound } from "next/navigation";
import VocabCategoryClient from "@/components/VocabCategoryClient";
import {
  getVocabCategories,
  getVocabCategory,
  getVocabWordsByCategory,
} from "@/lib/vocabs";

interface Props {
  params: Promise<{ categorySlug: string }>;
}

export async function generateStaticParams() {
  return getVocabCategories().map((c) => ({ categorySlug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { categorySlug } = await params;
  const cat = getVocabCategory(categorySlug);
  if (!cat) return { title: "Category Not Found | Hadish" };
  return {
    title: `${cat.title} (${cat.hinglishTitle}) — Quranic Vocabs | Hadish`,
    description: cat.descriptionEnglish,
  };
}

export default async function VocabCategoryPage({ params }: Props) {
  const { categorySlug } = await params;
  const categories = getVocabCategories();
  const category = categories.find((c) => c.slug === categorySlug);
  if (!category) notFound();

  const words = getVocabWordsByCategory(categorySlug);
  const idx = categories.findIndex((c) => c.slug === categorySlug);
  const prevCategory = idx > 0 ? categories[idx - 1] : undefined;
  const nextCategory = idx < categories.length - 1 ? categories[idx + 1] : undefined;

  return (
    <VocabCategoryClient
      category={category}
      words={words}
      prevCategory={prevCategory}
      nextCategory={nextCategory}
    />
  );
}

