import fs from 'fs';
const b83 = JSON.parse(fs.readFileSync('data/bukhari/book-83.json', 'utf8'));
b83.chapters.forEach(c => {
  console.log('Ch', c.num, ':', c.title?.slice(0, 70), '| Arabic:', c.arabicTitle?.slice(0, 60), '| Hadiths:', c.hadithNums?.length);
  if (c.introEnglish || c.introArabic) console.log('   IntroEn:', c.introEnglish?.slice(0, 80));
});

