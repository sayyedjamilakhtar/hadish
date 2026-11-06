import fs from 'fs';
import { b65Chapters } from './b65-chapters-data.mjs';
import { b65DataPart1 } from './b65-data-part1.mjs';
import { b65DataPart2 } from './b65-data-part2.mjs';
import { b65DataPart3 } from './b65-data-part3.mjs';
import { b65DataPart4 } from './b65-data-part4.mjs';
import { b65DataPart5 } from './b65-data-part5.mjs';
import { b65DataPart6 } from './b65-data-part6.mjs';
import { b65DataPart7 } from './b65-data-part7.mjs';
import { b65DataPart8 } from './b65-data-part8.mjs';
import { b65DataPart9 } from './b65-data-part9.mjs';
import { b65DataPart10 } from './b65-data-part10.mjs';

const allUpdates = [
  ...b65DataPart1,
  ...b65DataPart2,
  ...b65DataPart3,
  ...b65DataPart4,
  ...b65DataPart5,
  ...b65DataPart6,
  ...b65DataPart7,
  ...b65DataPart8,
  ...b65DataPart9,
  ...b65DataPart10
];

console.log(`Loaded ${allUpdates.length} hadith updates for Book 65.`);

const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-65.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Prophetic Commentary on the Quran (Kitab at-Tafseer)";
book.arabicTitle = "كتاب التفسير";
book.hinglishTitle = "Tafseer-e-Quran - Quran Majeed Ki Aayaat Ki Nabawi Tafseer";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b65Chapters[i];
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
      narrator: update.narrator || update.narratorHinglish,
      narratorEnglish: update.narratorEnglish,
      hinglishText: update.urduText || update.text || update.hinglishText || update.hinglish?.text,
      englishText: update.englishText || update.english?.text,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Updated book-65.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 65);
if (item) {
  item.title = "Prophetic Commentary on the Quran (Kitab at-Tafseer)";
  item.arabicTitle = "كتاب التفسير";
  item.hinglishTitle = "Tafseer-e-Quran - Quran Majeed Ki Aayaat Ki Nabawi Tafseer";
  item.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json for Book 65.`);
}

