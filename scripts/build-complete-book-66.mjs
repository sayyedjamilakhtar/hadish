// scripts/build-complete-book-66.mjs
import fs from 'fs';
import { b66Chapters } from './b66-chapters-data.mjs';
import { b66Part1Hadiths } from './b66-data-part1.mjs';
import { b66Part2Hadiths } from './b66-data-part2.mjs';

const allUpdates = [
  ...b66Part1Hadiths,
  ...b66Part2Hadiths
];

console.log(`Loaded ${allUpdates.length} hadith updates for Book 66.`);

const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-66.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Virtues of the Quran (Kitab Fada'il al-Quran)";
book.arabicTitle = "كتاب فضائل القرآن";
book.hinglishTitle = "Fazaail-e-Quran - Quran Majeed Ki Fazeelat, Tilawat Aur Ahkaam Ka Bayan";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b66Chapters[i];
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
console.log(`Updated book-66.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 66);
if (item) {
  item.title = "Virtues of the Quran (Kitab Fada'il al-Quran)";
  item.arabicTitle = "كتاب فضائل القرآن";
  item.hinglishTitle = "Fazaail-e-Quran - Quran Majeed Ki Fazeelat, Tilawat Aur Ahkaam Ka Bayan";
  item.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json entry 66.`);
}

