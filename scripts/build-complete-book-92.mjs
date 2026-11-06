import fs from 'fs';
import { b92Chapters } from './b92-chapters-data.mjs';
import { b92DataPart1 } from './b92-data-part1.mjs';
import { b92DataPart2 } from './b92-data-part2.mjs';
import { b92DataPart3 } from './b92-data-part3.mjs';

const bookPath = 'data/bukhari/book-92.json';
const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));

book.title = "Afflictions and the End of the World (Kitab al-Fitan)";
book.arabicTitle = "كتاب الفتن";
book.hinglishTitle = "Fitnon Aur Qayamat Ki Nishaniyan (Kitab al-Fitan)";
book.chapters = b92Chapters;

const hadithMap = new Map();

// Load Part 1 (object map)
for (const [id, data] of Object.entries(b92DataPart1)) {
  hadithMap.set(Number(id), data);
}

// Load Part 2 (object map)
for (const [id, data] of Object.entries(b92DataPart2)) {
  hadithMap.set(Number(id), data);
}

// Load Part 3 (array of objects)
for (const data of b92DataPart3) {
  hadithMap.set(Number(data.id), data);
}

console.log(`Total mapped hadiths for Book 92: ${hadithMap.size}`);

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
const bIdx = index.findIndex(b => b.num === 92);
if (bIdx !== -1) {
  index[bIdx].title = book.title;
  index[bIdx].arabicTitle = book.arabicTitle;
  index[bIdx].hinglishTitle = book.hinglishTitle;
  index[bIdx].totalChapters = book.chapters.length;
  index[bIdx].totalHadiths = book.hadiths.length;
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  console.log(`Successfully updated ${indexPath} for Book 92.`);
}
