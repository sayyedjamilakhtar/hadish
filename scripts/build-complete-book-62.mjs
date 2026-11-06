import fs from 'fs';
import { b62Chapters } from './b62-chapters-data.mjs';
import { b62Part1 } from './b62-data-part1.mjs';
import { b62Part2 } from './b62-data-part2.mjs';
import { b62Part3 } from './b62-data-part3.mjs';

const allUpdates = [...b62Part1, ...b62Part2, ...b62Part3];
const updatesMap = new Map();
allUpdates.forEach(h => updatesMap.set(h.id, h));

const bookFilePath = 'data/bukhari/book-62.json';
const book = JSON.parse(fs.readFileSync(bookFilePath, 'utf8'));

// Update book metadata
book.title = "Companions of the Prophet (Fada'il Ashab an-Nabi ﷺ)";
book.arabicTitle = "كتاب فضائل أصحاب النبي صلى الله عليه وسلم";
book.hinglishTitle = "Sahaba-e-Kiram Ke Fazaail Aur Manaqib Ka Bayan";

// Update chapters by index
book.chapters = book.chapters.map((c, i) => {
  const update = b62Chapters[i];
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
console.log(`Updated book-62.json: ${updatedCount} hadiths updated out of ${book.hadiths.length}.`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const item = index.find(b => b.num === 62);
if (item) {
  item.title = "Companions of the Prophet (Fada'il Ashab an-Nabi ﷺ)";
  item.arabicTitle = "كتاب فضائل أصحاب النبي صلى الله عليه وسلم";
  item.hinglishTitle = "Sahaba-e-Kiram Ke Fazaail Aur Manaqib Ka Bayan";
  item.hadithCount = 120;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Updated index.json for Book 62.`);
}

