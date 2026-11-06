import fs from 'fs';
const b85 = JSON.parse(fs.readFileSync('data/bukhari/book-85.json', 'utf8'));
b85.chapters.forEach(c => {
  console.log('Ch', c.num, ':', c.title?.slice(0, 60), '| Arabic:', c.arabicTitle?.slice(0, 50), '| Hadiths:', c.hadithNums);
  if (c.introEnglish || c.introArabic) console.log('   IntroEn:', c.introEnglish);
});

