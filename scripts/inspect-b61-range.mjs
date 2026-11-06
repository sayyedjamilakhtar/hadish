import fs from 'fs';

const start = parseInt(process.argv[2] || '1', 10);
const end = parseInt(process.argv[3] || '20', 10);

const b = JSON.parse(fs.readFileSync('data/bukhari/book-61.json', 'utf8'));

for (let i = start - 1; i < end && i < b.hadiths.length; i++) {
  const h = b.hadiths[i];
  console.log(`=== HADITH ${i + 1} (id: ${h.id}) ===`);
  console.log(`Raw Narrator: ${h.narratorEnglish || h.narrator}`);
  console.log(`English: ${h.englishText ? h.englishText.replace(/<[^>]+>/g, ' ').slice(0, 300) : ''}...`);
}

