import fs from 'fs';
import { b75Chapters } from './b75-chapters-data.mjs';
import { b75HadithsData } from './b75-hadiths-data.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-75.json', 'utf8'));

// Combine all updated hadiths
const updatedMap = new Map();
b75HadithsData.forEach(h => updatedMap.set(h.id, h));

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
  title: "Patients (Kitab al-Marda)",
  arabicTitle: "كتاب المرضى",
  hinglishTitle: "Kitab-ul-Marda - Mareez Aur Beemari Ke Ahkaam Ka Bayan",
  chapters: b75Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-75.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-75.json with 22 chapters and 37 hadiths.');

// Update index.json
const indexPath = 'data/bukhari/index.json';
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = indexData.find(b => b.num === 75 || b.bookNum === 75 || b.id === 75);
if (entry) {
  entry.title = finalBook.title;
  entry.arabicTitle = finalBook.arabicTitle;
  entry.hinglishTitle = finalBook.hinglishTitle;
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b75Chapters.length;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated index.json entry for Book 75.');
} else {
  console.warn('Book 75 not found in index.json');
}
