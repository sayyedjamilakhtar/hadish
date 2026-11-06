import fs from 'fs';

const start = parseInt(process.argv[2] || '1');
const end = parseInt(process.argv[3] || '32');

const b = JSON.parse(fs.readFileSync('data/bukhari/book-74.json', 'utf8'));

console.log(`Inspecting Book 74 hadiths from ${start} to ${end}:`);

for (let i = start; i <= end; i++) {
  const h = b.hadiths.find(x => x.id === i);
  if (!h) continue;
  console.log(`=== HADITH ${h.id} (Ch: ${h.chapterNum}) ===`);
  console.log(`Narrator: ${h.narrator}`);
  console.log(`Eng: ${h.englishText?.replace(/<[^>]+>/g, '').slice(0, 150)}...`);
  console.log('-'.repeat(50));
}

