import fs from 'fs';
import { b90Chapters } from './b90-chapters-data.mjs';
import { b90DataAll } from './b90-data-all.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-90.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Tricks / Legal Devices (Kitab al-Hiyal)",
  arabicTitle: "كتاب الحيل",
  hinglishTitle: "Heela-Sazi Ki Mazammat (Kitab al-Hiyal)",
  chapters: b90Chapters,
  hadiths: rawBook.hadiths.map((h, idx) => {
    const id = h.id || (idx + 1);
    const update = b90DataAll[id];
    if (!update) {
      console.warn(`Warning: Missing update for hadith ${id}`);
      return h;
    }
    return {
      ...h,
      narrator: update.narrator,
      narratorEnglish: update.narratorEnglish,
      hinglishText: update.hinglishText,
      englishText: update.englishText,
      summaryMessage: update.summaryMessage,
      summaryMessageEnglish: update.summaryMessageEnglish
    };
  })
};

fs.writeFileSync('data/bukhari/book-90.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-90.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 90 || b.bookNumber === 90 || b.id === 90);
if (bIdx !== -1) {
  index[bIdx].title = "Tricks / Legal Devices (Kitab al-Hiyal)";
  index[bIdx].arabicTitle = "كتاب الحيل";
  index[bIdx].hinglishTitle = "Heela-Sazi Ki Mazammat (Kitab al-Hiyal)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 90 not found in index.json!');
}

