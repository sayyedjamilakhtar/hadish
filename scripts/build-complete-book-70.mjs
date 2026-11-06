import fs from 'fs';
import { b70Chapters } from './b70-chapters-data.mjs';
import { b70Part1 } from './b70-data-part1.mjs';
import { b70Part2 } from './b70-data-part2.mjs';
import { b70Part3 } from './b70-data-part3.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-70.json', 'utf8'));

// Combine all updated hadiths
const allUpdated = [...b70Part1, ...b70Part2, ...b70Part3];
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
  title: "Food, Meals (Kitab al-At'imah)",
  arabicTitle: "كتاب الأطعمة",
  hinglishTitle: "Kitab-ul-At'imah - Khane Peene Ke Masail Aur Aadaab-e-Dastarkhwan Ka Bayan",
  chapters: b70Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-70.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-70.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 70 || b.bookNum === 70 || b.id === 70);
if (entry) {
  entry.title = "Food, Meals (Kitab al-At'imah)";
  entry.arabicTitle = "كتاب الأطعمة";
  entry.hinglishTitle = "Kitab-ul-At'imah - Khane Peene Ke Masail Aur Aadaab-e-Dastarkhwan Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b70Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 70');
} else {
  console.warn('Could not find Book 70 in index.json!');
}

