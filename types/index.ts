export interface Book {
  num: number;
  title: string;
  arabicTitle: string;
  hinglishTitle: string;
  hadithCount: number;
  startHadith?: number;
  endHadith?: number;
  chapterCount?: number;
  isIntroduction?: boolean;
}

export interface Chapter {
  num: number;
  title: string;
  arabicTitle: string;
  hinglishTitle?: string;
  introArabic?: string;
  introHinglish?: string;
  introEnglish?: string;
  hadithNums?: number[];
  summaryMessage?: string;
  summaryMessageEnglish?: string;
}

export interface Hadith {
  id: number;
  globalNum: number;
  chapterNum: number;
  narrator: string;
  narratorEnglish?: string;
  arabicText: string;
  hinglishText: string;
  englishText: string;
  summaryMessage: string;
  summaryMessageEnglish?: string;
  reference: string;
  inBookRef: string;
  uscMsaRef?: string;
}

export interface BookData {
  bookNum: number;
  title: string;
  arabicTitle: string;
  hinglishTitle: string;
  isIntroduction?: boolean;
  chapters: Chapter[];
  hadiths: Hadith[];
}

export type VocabPartOfSpeech = "particle" | "noun" | "verb";

export interface VocabCategory {
  slug: string;
  num: number;
  title: string;
  hinglishTitle: string;
  arabicTitle: string;
  descriptionEnglish: string;
  descriptionHinglish: string;
  wordCount?: number;
}

export interface VocabWord {
  rank: number;
  arabic: string;
  transliteration: string;
  root: string | null;
  pos: VocabPartOfSpeech;
  frequency: number;
  categorySlug: string;
  englishMeaning: string;
  hinglishMeaning: string;
  memoryTipEnglish: string;
  memoryTipHinglish: string;
  exampleArabic: string;
  exampleRef: string;
  exampleEnglish: string;
  exampleHinglish: string;
}

export type WordLearningStatus = "new" | "learning" | "learned" | "revision";

export type ReviewRating = "again" | "difficult" | "good" | "easy";

export interface WordReviewProgress {
  status: WordLearningStatus;
  intervalMinutes: number;
  repetitions: number;
  lapses: number;
  lastReviewedAt: string;
  nextReviewAt: string;
}

export interface QuizAttemptRecord {
  id: string;
  date: string;
  mode: string;
  score: number;
  total: number;
}

export interface WordbookSettings {
  dailyGoal: number;
  arabicFontScale: "md" | "lg" | "xl";
  readerTheme: "cream" | "light" | "night";
  showTransliteration: boolean;
  showBothLanguages: boolean;
}

export interface WordbookState {
  progressByRank: Record<number, WordReviewProgress>;
  bookmarks: number[];
  bookPageBookmarks: string[];
  notesByRank: Record<number, string>;
  collectionsByRank: Record<number, string[]>;
  highlightedRanks: number[];
  lastReaderPageIndex: number;
  dailyActivity: Record<string, number>;
  quizAttempts: QuizAttemptRecord[];
  settings: WordbookSettings;
}
