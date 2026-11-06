import fs from 'fs';
import { b64Chapters } from './b64-chapters-data.mjs';
import { b64Part1 } from './b64-data-part1.mjs';
import { b64Part2 } from './b64-data-part2.mjs';
import { b64Part3 } from './b64-data-part3.mjs';
import { b64Part4 } from './b64-data-part4.mjs';
import { b64Part5 } from './b64-data-part5.mjs';
import { b64Part6 } from './b64-data-part6.mjs';
import { b64DataPart7 } from './b64-data-part7.mjs';
import { b64DataPart8 } from './b64-data-part8.mjs';
import { b64DataPart9 } from './b64-data-part9.mjs';
import { b64DataPart10 } from './b64-data-part10.mjs';

const allUpdates = [
  ...b64Part1,
  ...b64Part2,
  ...b64Part3,
  ...b64Part4,
  ...b64Part5,
  ...b64Part6,
  ...b64DataPart7,
  ...b64DataPart8,
  ...b64DataPart9,
  ...b64DataPart10
];

const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-64.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Military Expeditions (Kitab al-Maghazi)";
book.arabicTitle = "كتاب المغازي";
book.hinglishTitle = "Maghazi - Rasoolullah (ﷺ) Ke Ghazwaat Aur Saraya Ka Bayan";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b64Chapters[i];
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
      hinglishText: update.hinglishText || update.text || update.hinglish?.text,
      englishText: update.englishText || update.english?.text,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Updated book-64.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 64);
if (item) {
  item.title = "Military Expeditions (Kitab al-Maghazi)";
  item.arabicTitle = "كتاب المغازي";
  item.hinglishTitle = "Maghazi - Rasoolullah (ﷺ) Ke Ghazwaat Aur Saraya Ka Bayan";
  item.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json for Book 64.`);
}

