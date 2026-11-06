import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-50.json', 'utf8'));
console.log('=== Book 50 Chapters ===');
b.chapters.forEach(c => {
  console.log(`Ch ${c.num}: ${c.title}`);
  if (c.introEnglish) console.log(`   IntroEn: ${c.introEnglish}`);
});

console.log('\n=== Book 50 Hadiths ===');
b.hadiths.forEach((h, i) => {
  console.log(`--- Hadith ${i + 1} (id: ${h.id}, ch: ${h.chapterNum}) ---`);
  console.log(`Narrator: ${h.narrator || ''} | En: ${h.narratorEnglish || ''}`);
  console.log(`Arabic: ${h.arabicText}`);
  console.log(`Hinglish: ${h.hinglishText || ''}`);
  console.log(`English: ${h.englishText || h.text || ''}`);
});
