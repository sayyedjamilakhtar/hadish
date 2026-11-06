import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-76.json', 'utf8'));

const start = parseInt(process.argv[2] || '1', 10);
const end = parseInt(process.argv[3] || '30', 10);

const slice = rawBook.hadiths.filter(h => h.id >= start && h.id <= end);

console.log(`Inspecting Book 76 hadiths ${start} to ${end} (Count: ${slice.length})`);
slice.forEach(h => {
  console.log(`\n--- HADITH ID: ${h.id} (Global: ${h.globalNum}, Ch: ${h.chapterNum}) ---`);
  console.log(`Raw Narrator: ${h.narrator}`);
  console.log(`Raw English Narrator: ${h.narratorEnglish}`);
  const text = h.englishText || h.text || '';
  console.log(`Text preview: ${text.slice(0, 300).replace(/\n/g, ' ')}...`);
});

