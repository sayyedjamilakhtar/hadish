import fs from 'fs';
import { b94Chapters } from './b94-chapters-data.mjs';
import { b94DataAll } from './b94-data-all.mjs';

const bookPath = 'data/bukhari/book-94.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

book.title = "Wishes and Longing (Kitab at-Tamanni)";
book.arabicTitle = "كتاب التمني";
book.hinglishTitle = "Tamanna Aur Aarzoo Ka Bayan (Kitab at-Tamanni)";
book.chapters = b94Chapters;

const hadithMap = new Map();
b94DataAll.forEach(h => hadithMap.set(h.id, h));

book.hadiths.forEach(h => {
  const updated = hadithMap.get(h.id);
  if (!updated) {
    throw new Error(`Missing update for Hadith ID ${h.id}`);
  }
  h.narrator = updated.narrator;
  h.narratorEnglish = updated.narratorEnglish;
  h.hinglishText = updated.hinglishText;
  h.englishText = updated.englishText;
  h.summaryMessage = updated.summaryMessage;
  h.summaryMessageEnglish = updated.summaryMessageEnglish;
});

fs.writeFileSync(bookPath, JSON.stringify(book, null, 2), 'utf8');
console.log(`Successfully updated ${bookPath}`);

// Update index.json
const indexPath = 'data/bukhari/index.json';
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bIdx = index.findIndex(b => b.num === 94);
if (bIdx !== -1) {
  index[bIdx].title = book.title;
  index[bIdx].arabicTitle = book.arabicTitle;
  index[bIdx].hinglishTitle = book.hinglishTitle;
  index[bIdx].totalChapters = book.chapters.length;
  index[bIdx].totalHadiths = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Successfully updated ${indexPath} for Book 94.`);
}

