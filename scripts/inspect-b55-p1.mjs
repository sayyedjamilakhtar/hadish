import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-55.json', 'utf8'));
console.log('Book 55 chapters count:', b.chapters.length);
b.chapters.forEach(c => {
  console.log(`Ch ${c.num}: ${c.title}`);
  if (c.introEnglish) console.log(`   IntroEn: ${c.introEnglish.slice(0, 100)}...`);
});

console.log('\nBook 55 hadiths count:', b.hadiths.length);
for (let i = 0; i < 22; i++) {
  const h = b.hadiths[i];
  console.log(`--- [Idx ${i}] Hadith ${i + 1} (ch: ${h.chapterNum}) ---`);
  console.log(`NarratorEn: ${h.narratorEnglish || h.narrator}`);
  console.log(`Ar: ${h.arabicText?.slice(0, 80)}...`);
  console.log(`En: ${(h.englishText || h.text || '').slice(0, 100)}...`);
}

