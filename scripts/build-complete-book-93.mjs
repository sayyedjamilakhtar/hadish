import fs from 'fs';
import { b93Chapters } from './b93-chapters-data.mjs';
import { b93DataPart1 } from './b93-data-part1.mjs';
import { b93DataPart2 } from './b93-data-part2.mjs';
import { b93DataPart3 } from './b93-data-part3.mjs';

const allHadiths = [...b93DataPart1, ...b93DataPart2, ...b93DataPart3];
console.log(`Loaded ${allHadiths.length} hadith translations for Book 93.`);

const bookPath = 'data/bukhari/book-93.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

book.title = "Judgments and Governance (Kitab al-Ahkam)";
book.arabicTitle = "كتاب الأحكام";
book.hinglishTitle = "Ahkaam Aur Faisle (Kitab al-Ahkam)";
book.chapters = b93Chapters;

const hadithMap = new Map();
allHadiths.forEach(h => hadithMap.set(h.id, h));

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
const bIdx = index.findIndex(b => b.num === 93);
if (bIdx !== -1) {
  index[bIdx].title = book.title;
  index[bIdx].arabicTitle = book.arabicTitle;
  index[bIdx].hinglishTitle = book.hinglishTitle;
  index[bIdx].totalChapters = book.chapters.length;
  index[bIdx].totalHadiths = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Successfully updated ${indexPath} for Book 93.`);
}

