import fs from 'fs';
import { b85Chapters } from './b85-chapters-data.mjs';
import { b85Part1 } from './b85-data-part1.mjs';
import { b85Part2 } from './b85-data-part2.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-85.json', 'utf8'));

const allUpdated = [
  ...b85Part1,
  ...b85Part2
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
  title: "Laws of Inheritance (Kitab al-Fara'id)",
  arabicTitle: "كتاب الفرائض",
  hinglishTitle: "Kitab-ul-Fara'idh - Virasat Aur Tarkah Ke Shar'i Ahkaam Ka Bayan",
  chapters: b85Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-85.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully written data/bukhari/book-85.json');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIndex = indexData.findIndex(b => b.num === 85);
if (bookIndex !== -1) {
  indexData[bookIndex] = {
    ...indexData[bookIndex],
    title: "Laws of Inheritance (Kitab al-Fara'id)",
    arabicTitle: "كتاب الفرائض",
    hinglishTitle: "Kitab-ul-Fara'idh - Virasat Aur Tarkah Ke Shar'i Ahkaam Ka Bayan",
    hadithCount: finalHadiths.length,
    chapterCount: b85Chapters.length
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 85');
} else {
  console.warn('Could not find Book 85 in index.json!');
}

