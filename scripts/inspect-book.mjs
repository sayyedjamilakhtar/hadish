import fs from 'fs';

const bookNum = process.argv[2] || 25;
const start = parseInt(process.argv[3] || '1', 10);
const end = parseInt(process.argv[4] || '10', 10);

const data = JSON.parse(fs.readFileSync(`data/bukhari/book-${bookNum}.json`, 'utf8'));
const hadiths = data.hadiths.filter(h => h.id >= start && h.id <= end);

hadiths.forEach(h => {
  console.log(`=== Hadith ${h.id} (Global ${h.globalId}) ===`);
  console.log(`Narrator: ${h.narrator}`);
  console.log(`Arabic: ${h.arabicText?.substring(0, 100)}...`);
  console.log(`English: ${h.englishText?.replace(/<[^>]+>/g, ' ').substring(0, 150)}...`);
});
