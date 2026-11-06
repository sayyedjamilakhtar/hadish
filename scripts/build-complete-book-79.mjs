import fs from 'fs';
import { b79Chapters } from './b79-chapters-data.mjs';
import { b79Part1 } from './b79-data-part1.mjs';
import { b79Part2 } from './b79-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-79.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [
  ...b79Part1,
  ...b79Part2
];
const updatedMap = new Map();
allUpdated.forEach(h => updatedMap.set(h.id, h));

console.log('Total updated hadiths available:', updatedMap.size);

const finalHadiths = rawBook.hadiths.map(rawH => {
  const up = updatedMap.get(rawH.id);
  if (!up) {
    console.warn('Missing update for hadith ID:', rawH.id);
    return rawH;
  }
  return {
    ...rawH,
    narrator: up.narrator,
    narratorEnglish: up.narratorEnglish,
    hinglishText: up.hinglishText,
    englishText: up.englishText,
    summaryMessage: up.summaryMessage,
    summaryMessageEnglish: up.summaryMessageEnglish
  };
});

const finalBook = {
  ...rawBook,
  title: "Asking Permission (Kitab al-Isti'dhan)",
  arabicTitle: "كتاب الاستئذان",
  hinglishTitle: "Kitab-ul-Isti'dhan - Ijazat Lene Aur Salam Ke Aadaab Ka Bayan",
  chapters: b79Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-79.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-79.json with', b79Chapters.length, 'chapters and', finalHadiths.length, 'hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 79 || b.bookNum === 79 || b.id === 79);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b79Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 79.');
} else {
  console.warn('Book 79 not found in index.json');
}

