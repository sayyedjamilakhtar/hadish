import fs from 'fs';
import { b72Chapters } from './b72-chapters-data.mjs';
import { b72Part1 } from './b72-data-part1.mjs';
import { b72Part2 } from './b72-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-72.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [...b72Part1, ...b72Part2];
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
  title: "Slaughtering and Hunting (Kitab adh-Dhaba'ih was-Sayd)",
  arabicTitle: "كتاب الذبائح والصيد",
  hinglishTitle: "Kitab-uz-Zaba'ih Was-Sayd - Zibah Aur Shikar Ke Ahkaam Ka Bayan",
  chapters: b72Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-72.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-72.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 72 || b.bookNum === 72 || b.id === 72);
if (entry) {
  entry.title = "Slaughtering and Hunting (Kitab adh-Dhaba'ih was-Sayd)";
  entry.arabicTitle = "كتاب الذبائح والصيد";
  entry.hinglishTitle = "Kitab-uz-Zaba'ih Was-Sayd - Zibah Aur Shikar Ke Ahkaam Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b72Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 72');
} else {
  console.warn('Could not find Book 72 in index.json!');
}

