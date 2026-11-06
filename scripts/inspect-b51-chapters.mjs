import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-51.json', 'utf8'));
console.log('Book 51 chapters count:', b.chapters.length);
b.chapters.forEach(c => {
  console.log(`Ch ${c.num}: ${c.title} | ar: ${c.titleArabic || ''}`);
  if (c.introEnglish) {
    console.log(`   IntroEn: ${c.introEnglish.slice(0, 100)}...`);
  }
});
