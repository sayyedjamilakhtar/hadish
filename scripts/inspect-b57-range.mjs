import fs from 'fs';

const start = parseInt(process.argv[2] || '1');
const end = parseInt(process.argv[3] || '63');

const b = JSON.parse(fs.readFileSync('data/bukhari/book-57.json', 'utf8'));

console.log(`=== Book 57 Hadiths ${start} to ${end} ===`);
const slice = b.hadiths.slice(start - 1, end);
slice.forEach(h => {
  console.log(`\n--- Hadith id: ${h.id} (Global: ${h.globalNum}, Ch: ${h.chapterNum}) ---`);
  console.log(`NarratorEn: ${h.narratorEnglish}`);
  console.log(`English: ${h.englishText ? h.englishText.replace(/\n+/g, ' ') : 'NONE'}`);
});

