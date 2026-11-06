import fs from 'fs';
import { b68Chapters } from './b68-chapters-data.mjs';
import { b68Part1Hadiths as b68Part1 } from './b68-data-part1.mjs';
import { b68Part2 } from './b68-data-part2.mjs';
import { b68Part3 } from './b68-data-part3.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-68.json', 'utf8'));

// Combine updated hadiths
const allUpdated = [...b68Part1, ...b68Part2, ...b68Part3];
const updatedMap = new Map();
allUpdated.forEach(h => updatedMap.set(h.id, h));

console.log('Total updated hadiths available:', updatedMap.size);

// Merge with raw book hadiths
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
    hinglishText: up.hinglishText || up.urduText,
    englishText: up.englishText,
    summaryMessage: up.summaryMessage,
    summaryMessageEnglish: up.summaryMessageEnglish
  };
});

const finalBook = {
  ...rawBook,
  title: "Divorce (Kitab at-Talaq)",
  arabicTitle: "كتاب الطلاق",
  hinglishTitle: "Kitab-ut-Talaq - Talaq, Khula, Iddat, Li'an Aur Ahkaam-e-Furqat Ka Bayan",
  chapters: b68Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-68.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-68.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 68 || b.bookNum === 68 || b.id === 68);
if (entry) {
  entry.title = "Divorce (Kitab at-Talaq)";
  entry.arabicTitle = "كتاب الطلاق";
  entry.hinglishTitle = "Kitab-ut-Talaq - Talaq, Khula, Iddat, Li'an Aur Ahkaam-e-Furqat Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 68');
} else {
  console.warn('Could not find Book 68 in index.json!');
}
