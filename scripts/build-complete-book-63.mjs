import fs from 'fs';
import { b63Chapters } from './b63-chapters-data.mjs';
import { b63Part1 } from './b63-data-part1.mjs';
import { b63Part2 } from './b63-data-part2.mjs';
import { b63Part3 } from './b63-data-part3.mjs';
import { b63Part4 } from './b63-data-part4.mjs';

const allUpdates = [...b63Part1, ...b63Part2, ...b63Part3, ...b63Part4];
const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-63.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Merits of the Helpers in Madinah (Ansar)";
book.arabicTitle = "كتاب مناقب الأنصار";
book.hinglishTitle = "Ansar-e-Madinah Ke Fazaail Aur Hijrat Ka Bayan";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b63Chapters[i];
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
      hinglishText: update.hinglishText || update.hinglish?.text,
      englishText: update.englishText || update.english?.text,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Updated book-63.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 63);
if (item) {
  item.title = "Merits of the Helpers in Madinah (Ansar)";
  item.arabicTitle = "كتاب مناقب الأنصار";
  item.hinglishTitle = "Ansar-e-Madinah Ke Fazaail Aur Hijrat Ka Bayan";
  item.hadithCount = 172;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json for Book 63.`);
}

