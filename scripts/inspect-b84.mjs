import fs from 'fs';
const b84 = JSON.parse(fs.readFileSync('data/bukhari/book-84.json', 'utf8'));
console.log('=== Chapters ===');
b84.chapters.forEach(c => {
  console.log('Ch', c.num, ':', c.title, '| Arabic:', c.arabicTitle, '| Hadiths:', c.hadithNums);
  if (c.introEnglish || c.introArabic) console.log('   IntroEn:', c.introEnglish);
});

console.log('\n=== Hadiths ===');
b84.hadiths.forEach(h => {
  console.log('ID:', h.id, 'Global:', h.globalNum, 'Ch:', h.chapterNum, 'Narrator:', h.narrator);
  console.log('Text:', h.englishText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100));
});

