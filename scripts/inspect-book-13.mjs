import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-13.json', 'utf8'));
console.log(`Total hadiths: ${d.hadiths.length}`);
for (let i = 0; i < d.hadiths.length; i++) {
  const h = d.hadiths[i];
  console.log(`[${i+1}/${d.hadiths.length}] Global: ${h.globalNum} | ID: ${h.id} | Ch: ${h.chapterNum} | Narrator: ${h.narrator}`);
}

