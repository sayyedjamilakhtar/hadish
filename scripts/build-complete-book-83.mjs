import fs from 'fs';
import { b83Chapters } from './b83-chapters-data.mjs';
import { b83Part1 } from './b83-data-part1.mjs';
import { b83Part2 } from './b83-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-83.json', 'utf8'));

const allUpdated = [
  ...b83Part1,
  ...b83Part2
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

const updatedBook = {
  ...rawBook,
  title: "Oaths and Vows (Kitab al-Ayman wan-Nudhur)",
  arabicTitle: "كتاب الأيمان والنذور",
  hinglishTitle: "Kitab-ul-Ayman Wan-Nudhur - Qasamon Aur Mannaton Ke Shar'i Ahkaam Ka Bayan",
  chapters: b83Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-83.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully written data/bukhari/book-83.json');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIndex = indexData.findIndex(b => b.num === 83);
if (bookIndex !== -1) {
  indexData[bookIndex] = {
    ...indexData[bookIndex],
    title: "Oaths and Vows (Kitab al-Ayman wan-Nudhur)",
    arabicTitle: "كتاب الأيمان والنذور",
    hinglishTitle: "Kitab-ul-Ayman Wan-Nudhur - Qasamon Aur Mannaton Ke Shar'i Ahkaam Ka Bayan",
    hadithCount: finalHadiths.length,
    chapterCount: b83Chapters.length
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 83');
} else {
  console.warn('Could not find Book 83 in index.json!');
}

