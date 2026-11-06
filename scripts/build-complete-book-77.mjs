import fs from 'fs';
import { b77Chapters } from './b77-chapters-data.mjs';
import { b77Part1 } from './b77-data-part1.mjs';
import { b77Part2 } from './b77-data-part2.mjs';
import { b77Part3 } from './b77-data-part3.mjs';
import { b77Part4 } from './b77-data-part4.mjs';
import { b77Part5 } from './b77-data-part5.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-77.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [
  ...b77Part1,
  ...b77Part2,
  ...b77Part3,
  ...b77Part4,
  ...b77Part5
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
  title: "Dress (Kitab al-Libas)",
  arabicTitle: "كتاب اللباس",
  hinglishTitle: "Kitab-ul-Libas - Libas Aur Zeenat Ke Ahkaam Ka Bayan",
  chapters: b77Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-77.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-77.json with', b77Chapters.length, 'chapters and', finalHadiths.length, 'hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 77 || b.bookNum === 77 || b.id === 77);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b77Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 77.');
} else {
  console.warn('Book 77 not found in index.json');
}

