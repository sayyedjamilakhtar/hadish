import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-52.json', 'utf8'));
console.log('Book 52 total hadiths:', b.hadiths.length);
for (let i = 0; i < 25; i++) {
  const h = b.hadiths[i];
  console.log(`--- [Idx ${i}] Hadith ${i + 1} (ch: ${h.chapterNum}) ---`);
  console.log(`NarratorEn: ${h.narratorEnglish || h.narrator}`);
  console.log(`Ar: ${h.arabicText?.slice(0, 100)}...`);
  console.log(`En: ${(h.englishText || h.text || '').slice(0, 130)}...`);
}
