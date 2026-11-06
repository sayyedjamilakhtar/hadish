import fs from 'fs';
import { b74Chapters } from './b74-chapters-data.mjs';
import { b74Part1 } from './b74-data-part1.mjs';
import { b74Part2 } from './b74-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-74.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [...b74Part1, ...b74Part2];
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
  title: "Drinks (Kitab al-Ashriba)",
  arabicTitle: "كتاب الأشربة",
  hinglishTitle: "Kitab-ul-Ashriba - Peene Ke Aadaab Aur Sharab Ki Hurmat Ka Bayan",
  chapters: b74Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-74.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-74.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 74 || b.bookNum === 74 || b.id === 74);
if (entry) {
  entry.title = "Drinks (Kitab al-Ashriba)";
  entry.arabicTitle = "كتاب الأشربة";
  entry.hinglishTitle = "Kitab-ul-Ashriba - Peene Ke Aadaab Aur Sharab Ki Hurmat Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b74Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 74');
} else {
  console.warn('Could not find Book 74 in index.json!');
}

