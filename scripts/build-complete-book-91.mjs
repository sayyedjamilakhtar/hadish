import fs from 'fs';
import { b91Chapters } from './b91-chapters-data.mjs';
import { b91DataPart1 } from './b91-data-part1.mjs';
import { b91DataPart2 } from './b91-data-part2.mjs';

const combinedHadiths = {
  ...b91DataPart1,
  ...b91DataPart2
};

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-91.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Interpretation of Dreams (Kitab Ta'bir ar-Ru'ya)",
  arabicTitle: "كتاب التعبير",
  hinglishTitle: "Khwab Aur Unki Tabeer (Kitab Ta'bir ar-Ru'ya)",
  chapters: b91Chapters,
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

fs.writeFileSync('data/bukhari/book-91.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-91.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 91 || b.bookNumber === 91 || b.id === 91);
if (bIdx !== -1) {
  index[bIdx].title = "Interpretation of Dreams (Kitab Ta'bir ar-Ru'ya)";
  index[bIdx].arabicTitle = "كتاب التعبير";
  index[bIdx].hinglishTitle = "Khwab Aur Unki Tabeer (Kitab Ta'bir ar-Ru'ya)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 91 not found in index.json!');
}

