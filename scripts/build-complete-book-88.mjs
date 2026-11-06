import fs from 'fs';
import { b88Chapters } from './b88-chapters-data.mjs';
import { b88DataAll } from './b88-data-all.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-88.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Dealing with Apostates (Kitab Istitabat al-Murtaddin)",
  arabicTitle: "كتاب استتابة المرتدين",
  hinglishTitle: "Murtadon Aur Sarkashon Ke Ahkam (Kitab Istitabat al-Murtaddin)",
  chapters: b88Chapters,
  hadiths: rawBook.hadiths.map((h, idx) => {
    const id = h.id || (idx + 1);
    const update = b88DataAll[id];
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

fs.writeFileSync('data/bukhari/book-88.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-88.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 88 || b.bookNumber === 88 || b.id === 88);
if (bIdx !== -1) {
  index[bIdx].title = "Dealing with Apostates (Kitab Istitabat al-Murtaddin)";
  index[bIdx].arabicTitle = "كتاب استتابة المرتدين";
  index[bIdx].hinglishTitle = "Murtadon Aur Sarkashon Ke Ahkam (Kitab Istitabat al-Murtaddin)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 88 not found in index.json!');
}

