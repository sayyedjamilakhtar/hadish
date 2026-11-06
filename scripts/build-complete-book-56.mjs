import fs from 'fs';
import { b56Meta, b56ChapterTitlesHinglish, b56ChapterIntrosHinglish } from './b56-chapters-data.mjs';
import { b56Part1 } from './b56-data-part1.mjs';
import { b56Part2 } from './b56-data-part2.mjs';
import { b56Part3 } from './b56-data-part3.mjs';
import { b56Part4 } from './b56-data-part4.mjs';
import { b56Part5 } from './b56-data-part5.mjs';
import { b56Part6 } from './b56-data-part6.mjs';

const allHadithData = {
  ...b56Part1,
  ...b56Part2,
  ...b56Part3,
  ...b56Part4,
  ...b56Part5,
  ...b56Part6
};

const bookPath = 'data/bukhari/book-56.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

// Update book metadata
book.title = b56Meta.title;
book.arabicTitle = b56Meta.arabicTitle;
book.nameHinglish = b56Meta.nameHinglish;

// Update chapters
book.chapters.forEach(c => {
  if (b56ChapterTitlesHinglish[c.num]) {
    c.titleHinglish = b56ChapterTitlesHinglish[c.num];
  }
  if (c.introEnglish && b56ChapterIntrosHinglish[c.num]) {
    c.introHinglish = b56ChapterIntrosHinglish[c.num];
  }
});

// Update hadiths
let updatedCount = 0;
book.hadiths.forEach(h => {
  const trans = allHadithData[h.id];
  if (!trans) {
    console.error(`Missing translation for Hadith id: ${h.id}`);
    return;
  }
  h.narrator = trans.narrator;
  h.narratorEnglish = trans.narratorEnglish;
  h.hinglishText = trans.hinglishText;
  h.englishText = trans.englishText;
  h.summaryMessage = trans.summaryMessage;
  h.summaryMessageEnglish = trans.summaryMessageEnglish;
  updatedCount++;
});

console.log(`Updated ${updatedCount} hadiths out of ${book.hadiths.length}.`);

fs.writeFileSync(bookPath, JSON.stringify(book, null, 2), 'utf8');
console.log('Saved data/bukhari/book-56.json successfully.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bEntry = indexData.find(b => b.num === 56);
if (bEntry) {
  bEntry.title = b56Meta.title;
  bEntry.arabicTitle = b56Meta.arabicTitle;
  bEntry.hinglishTitle = b56Meta.nameHinglish;
  bEntry.nameHinglish = b56Meta.nameHinglish;
  bEntry.hadithCount = book.hadiths.length;
}
fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
console.log('Updated data/bukhari/index.json for Book 56 successfully.');

