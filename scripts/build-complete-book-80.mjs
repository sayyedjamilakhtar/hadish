import fs from 'fs';
import { b80Chapters } from './b80-chapters-data.mjs';
import { b80Part1 } from './b80-data-part1.mjs';
import { b80Part2 } from './b80-data-part2.mjs';
import { b80Part3 } from './b80-data-part3.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-80.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [
  ...b80Part1,
  ...b80Part2,
  ...b80Part3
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
  title: "Invocations (Kitab ad-Da'awat)",
  arabicTitle: "كتاب الدعوات",
  hinglishTitle: "Kitab-ud-Da'awat - Duaon Aur Istighfar Ke Masnoon Ahkaam Ka Bayan",
  chapters: b80Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-80.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-80.json with', b80Chapters.length, 'chapters and', finalHadiths.length, 'hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 80 || b.bookNum === 80 || b.id === 80);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b80Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 80.');
} else {
  console.warn('Book 80 not found in index.json');
}

