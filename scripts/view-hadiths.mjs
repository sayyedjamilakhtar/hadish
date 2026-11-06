import fs from 'fs';

const bookNum = parseInt(process.argv[2] || '20');
const start = parseInt(process.argv[3] || '1');
const end = parseInt(process.argv[4] || '100');

const b = JSON.parse(fs.readFileSync(`data/bukhari/book-${bookNum}.json`, 'utf8'));

console.log(`=== Book ${bookNum}: ${b.title} ===`);
b.chapters?.forEach(c => {
  console.log(`Ch ${c.num}: ${c.title} (${c.arabicTitle})`);
  if (c.introEnglish || c.introArabic) console.log(`  Intro: ${c.introEnglish}`);
});

b.hadiths?.filter(h => h.id >= start && h.id <= end).forEach(h => {
  console.log(`\n--- Hadith ${h.id} (${h.reference}) | Narrator: ${h.narrator}`);
  console.log(`EN: ${h.englishText?.replace(/<[^>]+>/g, ' ').slice(0, 300)}`);
  console.log(`HI: ${h.hinglishText?.replace(/<[^>]+>/g, ' ').slice(0, 300)}`);
});
