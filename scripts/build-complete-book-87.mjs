import fs from 'fs';
import { b87Chapters } from './b87-chapters-data.mjs';
import { b87DataPart1 } from './b87-data-part1.mjs';
import { b87DataPart2 } from './b87-data-part2.mjs';

const combinedHadiths = {
  ...b87DataPart1,
  ...b87DataPart2
};

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-87.json', 'utf8'));

// Build updated book
const updatedBook = {
  ...rawBook,
  title: "Blood Money and Retaliation (Kitab ad-Diyyat)",
  arabicTitle: "كتاب الديات",
  hinglishTitle: "Qisas Aur Khoon-Baha Ke Ahkam (Kitab ad-Diyyat)",
  chapters: b87Chapters,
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

fs.writeFileSync('data/bukhari/book-87.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-87.json');

// Update index.json
const index = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const bIdx = index.findIndex(b => b.num === 87 || b.bookNumber === 87 || b.id === 87);
if (bIdx !== -1) {
  index[bIdx].title = "Blood Money and Retaliation (Kitab ad-Diyyat)";
  index[bIdx].arabicTitle = "كتاب الديات";
  index[bIdx].hinglishTitle = "Qisas Aur Khoon-Baha Ke Ahkam (Kitab ad-Diyyat)";
  index[bIdx].hadithCount = updatedBook.hadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(index, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json');
} else {
  console.error('Book 87 not found in index.json!');
}

