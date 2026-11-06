import fs from 'fs';
import { b57Meta, b57ChapterTitlesHinglish, b57ChapterIntrosHinglish } from './b57-chapters-data.mjs';
import { b57Part1 } from './b57-data-part1.mjs';
import { b57Part2 } from './b57-data-part2.mjs';

const allHadithData = {
  ...b57Part1,
  ...b57Part2
};

const bookPath = 'data/bukhari/book-57.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

// Update book metadata
book.title = b57Meta.title;
book.arabicTitle = b57Meta.arabicTitle;
book.nameHinglish = b57Meta.nameHinglish;

// Update chapters
book.chapters.forEach(c => {
  if (b57ChapterTitlesHinglish[c.num]) {
    c.titleHinglish = b57ChapterTitlesHinglish[c.num];
  }
  if (c.introEnglish && b57ChapterIntrosHinglish[c.num]) {
    c.introHinglish = b57ChapterIntrosHinglish[c.num];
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
console.log('Saved data/bukhari/book-57.json successfully.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bEntry = indexData.find(b => b.num === 57);
if (bEntry) {
  bEntry.title = b57Meta.title;
  bEntry.arabicTitle = b57Meta.arabicTitle;
  bEntry.hinglishTitle = b57Meta.nameHinglish;
  bEntry.nameHinglish = b57Meta.nameHinglish;
  bEntry.hadithCount = book.hadiths.length;
}
fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
console.log('Updated data/bukhari/index.json for Book 57 successfully.');

