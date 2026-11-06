import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-17.json', 'utf8'));

console.log('Chapters:');
d.chapters.forEach(c => console.log(`Ch ${c.num}: ${c.arabicTitle} | ${c.title} ${c.introEnglish ? '(has intro)' : ''}`));

console.log(`\nTotal Hadiths: ${d.hadiths.length}`);
d.hadiths.forEach((h, i) => {
  console.log(`[${i+1}/${d.hadiths.length}] Global: ${h.globalNum} | ID: ${h.id} | Ch: ${h.chapterNum} | Narrator: ${h.narrator}`);
  console.log(`  Arabic: ${h.arabicText.slice(0, 60)}...`);
  console.log(`  English: ${h.englishText.replace(/<[^>]+>/g, '').slice(0, 100)}...`);
});

