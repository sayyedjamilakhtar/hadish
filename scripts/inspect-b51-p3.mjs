import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-51.json', 'utf8'));
for (let i = 46; i < b.hadiths.length; i++) {
  const h = b.hadiths[i];
  console.log(`--- [Idx ${i}] Hadith ${i + 1} (ch: ${h.chapterNum}) ---`);
  console.log(`NarratorEn: ${h.narratorEnglish || h.narrator}`);
  console.log(`Ar: ${h.arabicText?.slice(0, 100)}...`);
  console.log(`En: ${(h.englishText || h.text || '').slice(0, 120)}...`);
}
