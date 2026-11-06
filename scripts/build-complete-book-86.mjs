import fs from 'fs';
import { b86Chapters } from './b86-chapters-data.mjs';
import { b86DataPart1 } from './b86-data-part1.mjs';
import { b86DataPart2 } from './b86-data-part2.mjs';
import { b86DataPart3 } from './b86-data-part3.mjs';

const combinedHadiths = {
  ...b86DataPart1,
  ...b86DataPart2,
  ...b86DataPart3
};

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-86.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Limits and Punishments (Kitab al-Hudud)",
  arabicTitle: "كتاب الحدود",
  hinglishTitle: "Shar'i Hudood Aur Sazaein (Kitab al-Hudud)",
  chapters: b86Chapters,
  hadiths: rawBook.hadiths.map((h, idx) => {
    const id = h.id || (idx + 1);
    const update = combinedHadiths[id];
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

fs.writeFileSync('data/bukhari/book-86.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-86.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 86 || b.bookNumber === 86 || b.id === 86);
if (bIdx !== -1) {
  index[bIdx].title = "Limits and Punishments (Kitab al-Hudud)";
  index[bIdx].arabicTitle = "كتاب الحدود";
  index[bIdx].hinglishTitle = "Shar'i Hudood Aur Sazaein (Kitab al-Hudud)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 86 not found in index.json!');
}
