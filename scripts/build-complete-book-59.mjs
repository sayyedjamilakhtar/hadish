import fs from 'fs';
import { b59Chapters } from './b59-chapters-data.mjs';
import { b59Part1 } from './b59-data-part1.mjs';
import { b59Part2 } from './b59-data-part2.mjs';
import { b59Part3 } from './b59-data-part3.mjs';

const allUpdates = [...b59Part1, ...b59Part2, ...b59Part3];
const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-59.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

book.title = "Beginning of Creation";
book.arabicTitle = "كتاب بدء الخلق";
book.hinglishTitle = "Makhlooqat Aur Kainaat Ki Shuru'aat Ka Bayan";

// Update chapters
const chaptersMap = new Map();
b59Chapters.forEach(c => chaptersMap.set(c.num, c));

book.chapters = book.chapters.map(c => {
  const updated = chaptersMap.get(c.num);
  if (updated) {
    return {
      ...c,
      title: updated.title,
      arabicTitle: updated.arabicTitle,
      hinglishTitle: updated.hinglishTitle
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
const entry = indexData.find(b => b.num === 59);
if (entry) {
  entry.title = book.title;
  entry.arabicTitle = book.arabicTitle;
  entry.hinglishTitle = book.hinglishTitle;
  entry.hadithCount = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log(`Updated ${indexPath} for Book 59 successfully.`);
} else {
  console.log('Book 59 not found in index.json');
}

