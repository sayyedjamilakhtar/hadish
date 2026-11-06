import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-64.json', 'utf8'));
console.log('Book 64 total chapters:', b.chapters.length);
b.chapters.forEach((c, idx) => {
  console.log(`[${idx}] Ch ${c.num}: "${c.title}" (${c.arabicTitle || ''})`);
  if (c.introArabic || c.introEnglish || c.introHinglish) {
    console.log(`   Has intro. En: ${(c.introEnglish || '').slice(0, 80)}...`);
  }
});

