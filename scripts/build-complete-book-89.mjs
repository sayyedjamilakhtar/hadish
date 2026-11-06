import fs from 'fs';
import { b89Chapters } from './b89-chapters-data.mjs';
import { b89DataAll } from './b89-data-all.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-89.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Coercion (Kitab al-Ikrah)",
  arabicTitle: "كتاب الإكراه",
  hinglishTitle: "Zabardasti Aur Majboori Ke Ahkam (Kitab al-Ikrah)",
  chapters: b89Chapters,
  hadiths: rawBook.hadiths.map((h, idx) => {
    const id = h.id || (idx + 1);
    const update = b89DataAll[id];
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

fs.writeFileSync('data/bukhari/book-89.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-89.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 89 || b.bookNumber === 89 || b.id === 89);
if (bIdx !== -1) {
  index[bIdx].title = "Coercion (Kitab al-Ikrah)";
  index[bIdx].arabicTitle = "كتاب الإكراه";
  index[bIdx].hinglishTitle = "Zabardasti Aur Majboori Ke Ahkam (Kitab al-Ikrah)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 89 not found in index.json!');
}

