import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-12.json', 'utf8'));
for (const h of d.hadiths) {
  console.log(`\n================ HADITH ${h.globalNum} (ID: ${h.id}, CH: ${h.chapterNum}) ================`);
  console.log('NARRATOR:', h.narrator);
  console.log('NARRATOR ENG:', h.narratorEnglish);
  console.log('ARABIC:', h.arabicText);
  console.log('HINGLISH RAW:\n', h.hinglishText);
  console.log('ENGLISH RAW:\n', h.englishText);
}
for (const c of d.chapters) {
  console.log(`\n================ CHAPTER ${c.num} ================`);
  console.log('TITLE:', c.title);
  console.log('ARABIC TITLE:', c.arabicTitle);
  console.log('INTRO ENG:', c.introEnglish);
}

