import fs from 'fs';
import { b69Chapters } from './b69-chapters-data.mjs';
import { b69HadithsData } from './b69-hadiths-data.mjs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-69.json', 'utf8'));

const hadithMap = new Map();
b69HadithsData.forEach(h => hadithMap.set(h.id, h));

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
  title: "Family Expenses, Maintenance (Kitab an-Nafaqat)",
  arabicTitle: "كتاب النفقات",
  hinglishTitle: "Kitab-un-Nafaqat - Ahl-o-Ayaal, Biwi Aur Bachhon Ke Kharch-o-Kaffalat Ka Bayan",
  chapters: b69Chapters,
  hadiths: finalHadiths
};

fs.writeFileSync('data/bukhari/book-69.json', JSON.stringify(finalBook, null, 2), 'utf8');
console.log('Successfully wrote data/bukhari/book-69.json');

// Update data/bukhari/index.json
const indexData = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
const entry = indexData.find(b => b.num === 69 || b.bookNum === 69 || b.id === 69);
if (entry) {
  entry.title = "Family Expenses, Maintenance (Kitab an-Nafaqat)";
  entry.arabicTitle = "كتاب النفقات";
  entry.hinglishTitle = "Kitab-un-Nafaqat - Ahl-o-Ayaal, Biwi Aur Bachhon Ke Kharch-o-Kaffalat Ka Bayan";
  entry.hadithCount = finalHadiths.length;
  entry.chapterCount = b69Chapters.length;
  fs.writeFileSync('data/bukhari/index.json', JSON.stringify(indexData, null, 2), 'utf8');
  console.log('Successfully updated data/bukhari/index.json for Book 69');
} else {
  console.warn('Could not find Book 69 in index.json!');
}

