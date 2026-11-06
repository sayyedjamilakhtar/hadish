import fs from 'fs';
import { b73Chapters } from './b73-chapters-data.mjs';
import { b73HadithsData } from './b73-hadiths-data.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-73.json', 'utf8'));

const hadithMap = new Map();
b73HadithsData.forEach(h => hadithMap.set(h.id, h));

console.log('Total updated hadiths available:', hadithMap.size);

const finalHadiths = rawBook.hadiths.map(rawH => {
  const up = hadithMap.get(rawH.id);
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
  title: "Sacrifices (Al-Udhiya / Al-Adahi)",
  arabicTitle: "كتاب الأضاحي",
  hinglishTitle: "Kitab-ul-Adahi - Qurbani Ke Ahkaam-o-Masaail Ka Bayan",
  chapters: b73Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-73.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-73.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 73 || b.bookNum === 73 || b.id === 73);
if (entry) {
  entry.title = "Sacrifices (Al-Udhiya / Al-Adahi)";
  entry.arabicTitle = "كتاب الأضاحي";
  entry.hinglishTitle = "Kitab-ul-Adahi - Qurbani Ke Ahkaam-o-Masaail Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b73Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 73');
} else {
  console.warn('Could not find Book 73 in index.json!');
}

