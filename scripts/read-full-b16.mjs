import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-16.json', 'utf8'));

d.hadiths.forEach((h, i) => {
  console.log(`\n================ HADITH ${h.globalNum} (ID: ${h.id}, CH: ${h.chapterNum}) ================`);
  console.log('NARRATOR:', h.narrator);
  console.log('NARRATOR ENG:', h.narratorEnglish);
  console.log('ARABIC:', h.arabicText.slice(0, 150));
  console.log('ENGLISH RAW:\n', h.englishText.replace(/<[^>]+>/g, '').slice(0, 250));
});

