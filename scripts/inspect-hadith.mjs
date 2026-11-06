import fs from 'fs';

const bookNum = parseInt(process.argv[2]) || 63;
const hadithId = parseInt(process.argv[3]) || 136;

const book = JSON.parse(fs.readFileSync(`data/bukhari/book-${bookNum}.json`, 'utf8'));
const h = book.hadiths.find(x => x.id === hadithId);

if (h) {
  console.log(`=== BOOK ${bookNum} HADITH ${hadithId} ===`);
  console.log(`Narrator (En): ${h.narratorEnglish}`);
  console.log(`Narrator (Hi): ${h.narratorHinglish}`);
  console.log(`\n--- ENGLISH ---`);
  console.log(h.englishText || h.english?.text);
  console.log(`\n--- ARABIC ---`);
  console.log(h.arabicText);
} else {
  console.log(`Hadith ${hadithId} not found in book ${bookNum}`);
}

