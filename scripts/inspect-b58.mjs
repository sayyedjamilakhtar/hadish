import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-58.json', 'utf8'));

b.hadiths.forEach(h => {
  console.log(`\n--- Hadith id: ${h.id} (Global: ${h.globalNum}, Ch: ${h.chapterNum}) ---`);
  console.log(`NarratorEn: ${h.narratorEnglish}`);
  console.log(`English: ${h.englishText ? h.englishText.replace(/\n+/g, ' ') : 'NONE'}`);
});

