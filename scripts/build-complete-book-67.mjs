// scripts/build-complete-book-67.mjs
import fs from 'fs';
import { b67Chapters } from './b67-chapters-data.mjs';
import { b67Part1Hadiths } from './b67-data-part1.mjs';
import { b67Part2Hadiths } from './b67-data-part2.mjs';
import { b67Part3Hadiths } from './b67-data-part3.mjs';
import { b67Part4Hadiths } from './b67-data-part4.mjs';
import { b67Part5Hadiths } from './b67-data-part5.mjs';

const allUpdates = [
  ...b67Part1Hadiths,
  ...b67Part2Hadiths,
  ...b67Part3Hadiths,
  ...b67Part4Hadiths,
  ...b67Part5Hadiths
];

console.log(`Loaded ${allUpdates.length} hadith updates for Book 67.`);

const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-67.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Wedlock, Marriage (Kitab an-Nikah)";
book.arabicTitle = "كتاب النكاح";
book.hinglishTitle = "Kitab-un-Nikah - Nikah, Mahr, Shart-o-Ahkaam Aur Huqooq-e-Zaujain Ka Bayan";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b67Chapters[i];
  if (update) {
    return {
      ...c,
      title: update.title,
      arabicTitle: update.arabicTitle || c.arabicTitle,
      hinglishTitle: update.hinglishTitle,
      introArabic: update.introArabic !== undefined ? update.introArabic : c.introArabic,
      introEnglish: update.introEnglish !== undefined ? update.introEnglish : c.introEnglish,
      introHinglish: update.introHinglish !== undefined ? update.introHinglish : c.introHinglish
    };
  }
  return c;
});

// Update hadiths
let updatedCount = 0;
book.hadiths = book.hadiths.map(h => {
  const update = updatesMap.get(h.id);
  if (update) {
    updatedCount++;
    return {
      ...h,
      chapterId: update.chapterId !== undefined ? update.chapterId : h.chapterId,
      narrator: update.narrator,
      narratorEnglish: update.narratorEnglish,
      hinglishText: update.urduText,
      englishText: update.englishText,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Updated book-67.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 67);
if (item) {
  item.title = "Wedlock, Marriage (Kitab an-Nikah)";
  item.arabicTitle = "كتاب النكاح";
  item.hinglishTitle = "Kitab-un-Nikah - Nikah, Mahr, Shart-o-Ahkaam Aur Huqooq-e-Zaujain Ka Bayan";
  item.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json entry 67.`);
}

