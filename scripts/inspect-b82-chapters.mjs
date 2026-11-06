import fs from 'fs';
const b82 = JSON.parse(fs.readFileSync('data/bukhari/book-82.json', 'utf8'));
b82.chapters.forEach(c => {
  console.log('Ch', c.num, ':', c.title, '| Arabic:', c.arabicTitle, '| Hadiths:', c.hadithNums);
  if (c.introEnglish || c.introArabic) console.log('   IntroEn:', c.introEnglish);
});

