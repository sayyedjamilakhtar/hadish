import fs from 'fs';
import { b71Chapters } from './b71-chapters-data.mjs';
import { b71HadithsData } from './b71-hadiths-data.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-71.json', 'utf8'));

const hadithMap = new Map();
b71HadithsData.forEach(h => hadithMap.set(h.id, h));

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
  title: "Sacrifice on the Occasion of Birth ('Aqiqa) (Kitab al-'Aqiqa)",
  arabicTitle: "كتاب العقيقة",
  hinglishTitle: "Kitab-ul-Aqiqa - Pedaish Par Qurbani, Tahneek Aur Namkaran Ka Bayan",
  chapters: b71Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-71.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-71.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 71 || b.bookNum === 71 || b.id === 71);
if (entry) {
  entry.title = "Sacrifice on the Occasion of Birth ('Aqiqa) (Kitab al-'Aqiqa)";
  entry.arabicTitle = "كتاب العقيقة";
  entry.hinglishTitle = "Kitab-ul-Aqiqa - Pedaish Par Qurbani, Tahneek Aur Namkaran Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b71Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 71');
} else {
  console.warn('Could not find Book 71 in index.json!');
}

