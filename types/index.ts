export interface Book {
  num: number;
  title: string;
  arabicTitle: string;
  hinglishTitle: string;
  hadithCount: number;
  startHadith?: number;
  endHadith?: number;
  chapterCount?: number;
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
  chapters: Chapter[];
  hadiths: Hadith[];
}
