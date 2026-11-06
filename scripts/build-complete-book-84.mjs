import fs from 'fs';
import { b84Chapters } from './b84-chapters-data.mjs';
import { b84Hadiths } from './b84-data-all.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-84.json', 'utf8'));

const updatedMap = new Map();
b84Hadiths.forEach(h => updatedMap.set(h.id, h));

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
  title: "Expiation for Unfulfilled Oaths (Kitab Kaffarat al-Ayman)",
  arabicTitle: "كتاب كفارات الأيمان",
  hinglishTitle: "Kitab Kaffarat-il-Ayman - Qasamon Ke Kaffare Ka Bayan",
  chapters: b84Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-84.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully written data/bukhari/book-84.json');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIndex = indexData.findIndex(b => b.num === 84);
if (bookIndex !== -1) {
  indexData[bookIndex] = {
    ...indexData[bookIndex],
    title: "Expiation for Unfulfilled Oaths (Kitab Kaffarat al-Ayman)",
    arabicTitle: "كتاب كفارات الأيمان",
    hinglishTitle: "Kitab Kaffarat-il-Ayman - Qasamon Ke Kaffare Ka Bayan",
    hadithCount: finalHadiths.length,
    chapterCount: b84Chapters.length
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 84');
} else {
  console.warn('Could not find Book 84 in index.json!');
}

