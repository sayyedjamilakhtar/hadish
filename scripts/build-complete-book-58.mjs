import fs from 'fs';
import { b58Meta, b58ChapterTitlesHinglish, b58ChapterIntrosHinglish } from './b58-chapters-data.mjs';
import { b58Data } from './b58-data.mjs';

const bookPath = 'data/bukhari/book-58.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

// Update book metadata
book.title = b58Meta.title;
book.arabicTitle = b58Meta.arabicTitle;
book.nameHinglish = b58Meta.nameHinglish;

// Update chapters
book.chapters.forEach(c => {
  if (b58ChapterTitlesHinglish[c.num]) {
    c.titleHinglish = b58ChapterTitlesHinglish[c.num];
  }
  if (c.num === 18 && (!c.title || c.title.trim() === '')) {
    c.title = "Truce and Peace Treaty with the Pagans (Sulah Hudaybiyah)";
    c.titleHinglish = b58ChapterTitlesHinglish[18];
  }
  if (c.introEnglish && b58ChapterIntrosHinglish[c.num]) {
    c.introHinglish = b58ChapterIntrosHinglish[c.num];
  }
});

// Update hadiths
let updatedCount = 0;
book.hadiths.forEach(h => {
  const trans = b58Data[h.id];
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
console.log('Saved data/bukhari/book-58.json successfully.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bEntry = indexData.find(b => b.num === 58);
if (bEntry) {
  bEntry.title = b58Meta.title;
  bEntry.arabicTitle = b58Meta.arabicTitle;
  bEntry.hinglishTitle = b58Meta.nameHinglish;
  bEntry.nameHinglish = b58Meta.nameHinglish;
  bEntry.hadithCount = book.hadiths.length;
}
fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
console.log('Updated data/bukhari/index.json for Book 58 successfully.');

