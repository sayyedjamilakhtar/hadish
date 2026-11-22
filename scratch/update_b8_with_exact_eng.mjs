import fs from 'fs';

const b8Exact = JSON.parse(fs.readFileSync('scratch/b8_exact_sunnah_hadiths.json', 'utf8'));
const currentB8 = JSON.parse(fs.readFileSync('data/muslim/book-8.json', 'utf8'));

let updatedCount = 0;
currentB8.hadiths.forEach((h) => {
  const exact = b8Exact.find(e => e.id === h.id);
  if (exact && exact.englishText) {
    if (h.englishText !== exact.englishText) {
      h.englishText = exact.englishText;
      updatedCount++;
    }
  }
  if (exact && exact.arabicText && exact.arabicText.length > 10) {
    h.arabicText = exact.arabicText;
  }
});

console.log(`Updated ${updatedCount} hadiths in Book 8 with complete English text from Sunnah.com!`);
fs.writeFileSync('data/muslim/book-8.json', JSON.stringify(currentB8, null, 2), 'utf8');
console.log('Saved data/muslim/book-8.json');

// Let's verify Hadith 23 and 24 in currentB8
console.log('\n--- Verified Hadith 23 in book-8.json ---');
console.log(currentB8.hadiths[22].englishText);
console.log('\n--- Verified Hadith 24 in book-8.json ---');
console.log(currentB8.hadiths[23].englishText);
