import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-13.json', 'utf8'));

for (let i = 16; i < d.hadiths.length; i++) {
  const h = d.hadiths[i];
  console.log(`\n=== HADITH ${h.globalNum} (id:${h.id}, ch:${h.chapterNum}) ===`);
  console.log('NARRATOR:', h.narrator);
  console.log('ARABIC:', h.arabicText.slice(0, 160));
  console.log('ENGLISH:', h.englishText.replace(/<[^>]+>/g, '').slice(0, 300));
}

