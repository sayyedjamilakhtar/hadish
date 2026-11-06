import fs from 'fs';
import { b82Chapters } from './b82-chapters-data.mjs';
import { b82Hadiths } from './b82-data-all.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-82.json', 'utf8'));

const updatedMap = new Map();
b82Hadiths.forEach(h => updatedMap.set(h.id, h));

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
  title: "Divine Preordainment (Kitab al-Qadar)",
  arabicTitle: "كتاب القدر",
  hinglishTitle: "Kitab-ul-Qadar - Taqdeer Aur Qaza-o-Qadar Par Imaan Ka Bayan",
  chapters: b82Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-82.json', JSON.stringify(updatedBook, null, 2), 'utf8');
console.log('Successfully written data/bukhari/book-82.json');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const bookIndex = indexData.findIndex(b => b.num === 82);
if (bookIndex !== -1) {
  indexData[bookIndex] = {
    ...indexData[bookIndex],
    title: "Divine Preordainment (Kitab al-Qadar)",
    arabicTitle: "كتاب القدر",
    hinglishTitle: "Kitab-ul-Qadar - Taqdeer Aur Qaza-o-Qadar Par Imaan Ka Bayan",
    hadithCount: finalHadiths.length,
    chapterCount: b82Chapters.length
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 82');
} else {
  console.warn('Could not find Book 82 in index.json!');
}

