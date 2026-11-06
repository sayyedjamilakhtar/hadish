import fs from 'fs';

const start = parseInt(process.argv[2]) || 1;
const end = parseInt(process.argv[3]) || 20;

const book = JSON.parse(fs.readFileSync('data/bukhari/book-66.json', 'utf8'));

for (let i = start; i <= end; i++) {
  const h = book.hadiths.find(x => x.id === i);
  if (!h) continue;
  console.log(`=== HADITH ${i} (id: ${h.id}) ===`);
  console.log(`Raw Narrator: ${h.narratorEnglish || h.narrator}`);
  const cleanEng = (h.englishText || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`English: ${cleanEng.slice(0, 250)}...`);
  console.log(`Arabic: ${(h.arabicText || '').slice(0, 100)}...`);
  console.log('--------------------------------------------------');
}

