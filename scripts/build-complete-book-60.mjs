import fs from 'fs';
import { b60Chapters } from './b60-chapters-data.mjs';
import { b60Part1 } from './b60-data-part1.mjs';
import { b60Part2 } from './b60-data-part2.mjs';
import { b60Part3 } from './b60-data-part3.mjs';
import { b60Part4 } from './b60-data-part4.mjs';

const allUpdates = [...b60Part1, ...b60Part2, ...b60Part3, ...b60Part4];
const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-60.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

book.title = "Prophets";
book.arabicTitle = "كتاب أحاديث الأنبياء";
book.hinglishTitle = "Ambiya-e-Kiram Ke Ahadees Aur Waqiyaat Ka Bayan";

// Update chapters
const chaptersMap = new Map();
b60Chapters.forEach(c => chaptersMap.set(c.num, c));

book.chapters = book.chapters.map(c => {
  const updated = chaptersMap.get(c.num);
  if (updated) {
    return {
      ...c,
      title: updated.title,
      arabicTitle: updated.arabicTitle,
      hinglishTitle: updated.hinglishTitle,
      intro: updated.intro || c.intro,
      introArabic: updated.introArabic || c.introArabic,
      introHinglish: updated.introHinglish || c.introHinglish
    };
  }
  return c;
});

// Update hadiths
let updatedCount = 0;
book.hadiths = book.hadiths.map(h => {
  const u = updatesMap.get(h.id);
  if (u) {
    updatedCount++;
    return {
      ...h,
      narrator: u.narrator || h.narrator,
      hinglishText: u.hinglishText,
      englishText: u.englishText || h.englishText,
      summaryMessage: u.summaryMessage,
      summaryMessageEnglish: u.summaryMessageEnglish
    };
  }
  return h;
});

console.log(`Updated ${updatedCount} hadiths out of ${book.hadiths.length}.`);

fs.writeFileSync(bookFilePath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Saved ${bookFilePath} successfully.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 60);
if (entry) {
  entry.title = book.title;
  entry.arabicTitle = book.arabicTitle;
  entry.hinglishTitle = book.hinglishTitle;
  entry.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log(`Updated ${indexPath} for Book 60 successfully.`);
} else {
  console.log('Book 60 not found in index.json');
}

