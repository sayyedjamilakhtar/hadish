import fs from 'fs';
import { b81Chapters } from './b81-chapters-data.mjs';
import { b81Part1 } from './b81-data-part1.mjs';
import { b81Part2 } from './b81-data-part2.mjs';
import { b81Part3 } from './b81-data-part3.mjs';
import { b81Part4 } from './b81-data-part4.mjs';
import { b81Part5 } from './b81-data-part5.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-81.json', 'utf8'));

// Combine all 181 updated hadiths
const allUpdated = [
  ...b81Part1,
  ...b81Part2,
  ...b81Part3,
  ...b81Part4,
  ...b81Part5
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
  title: "To Make the Heart Tender (Kitab ar-Riqaq)",
  arabicTitle: "كتاب الرقاق",
  hinglishTitle: "Kitab-ur-Riqaq - Dil Ko Naram Karne Aur Aakhirat Ki Fikr Ka Bayan",
  chapters: b81Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-81.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully written data/bukhari/book-81.json');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIndex = indexData.findIndex(b => b.num === 81);
if (bookIndex !== -1) {
  indexData[bookIndex] = {
    ...indexData[bookIndex],
    title: "To Make the Heart Tender (Kitab ar-Riqaq)",
    arabicTitle: "كتاب الرقاق",
    hinglishTitle: "Kitab-ur-Riqaq - Dil Ko Naram Karne Aur Aakhirat Ki Fikr Ka Bayan",
    hadithCount: finalHadiths.length,
    chapterCount: b81Chapters.length
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 81');
} else {
  console.warn('Could not find Book 81 in index.json!');
}

