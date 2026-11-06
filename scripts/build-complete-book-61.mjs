import fs from 'fs';
import { b61Chapters } from './b61-chapters-data.mjs';
import { b61Part1 } from './b61-data-part1.mjs';
import { b61Part2 } from './b61-data-part2.mjs';
import { b61Part3 } from './b61-data-part3.mjs';
import { b61Part4 } from './b61-data-part4.mjs';

const allUpdates = [...b61Part1, ...b61Part2, ...b61Part3, ...b61Part4];
const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-61.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Virtues and Merits (Kitab al-Manaqib)";
book.arabicTitle = "كتاب المناقب";
book.hinglishTitle = "Manaqib - Rasoolullah (ﷺ), Quraish Aur Arab Qabayil Ke Fazaail Ka Bayan";

// Update chapters
const chaptersMap = new Map();
b61Chapters.forEach(c => chaptersMap.set(c.num, c));

book.chapters = book.chapters.map(c => {
  const update = chaptersMap.get(c.num);
  if (update) {
    return {
      ...c,
      title: update.title,
      arabicTitle: update.arabicTitle || c.arabicTitle,
      hinglishTitle: update.hinglishTitle,
      introArabic: update.introArabic || c.introArabic,
      introEnglish: update.intro || update.introEnglish || c.introEnglish,
      introHinglish: update.introHinglish || c.introHinglish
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
      narrator: update.narrator,
      narratorEnglish: update.narratorEnglish,
      hinglishText: update.hinglishText,
      englishText: update.englishText,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  }
  return h;
});

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Updated book-61.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIdx = index.books.findIndex(b => b.bookNumber === 61);
if (bookIdx !== -1) {
  index.books[bookIdx].title = "Virtues and Merits (Kitab al-Manaqib)";
  index.books[bookIdx].arabicTitle = "كتاب المناقب";
  index.books[bookIdx].hinglishTitle = "Manaqib - Rasoolullah (ﷺ), Quraish Aur Arab Qabayil Ke Fazaail Ka Bayan";
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json for Book 61.`);
}
