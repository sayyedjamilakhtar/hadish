import fs from 'fs';
const b85 = JSON.parse(fs.readFileSync('data/bukhari/book-85.json', 'utf8'));
const list = b85.hadiths.map(h => ({
  id: h.id,
  globalNum: h.globalNum,
  chapterNum: h.chapterNum,
  narrator: h.narrator,
  narratorEnglish: h.narratorEnglish,
  text: h.englishText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}));
fs.writeFileSync('scripts/temp-b85-hadiths.json', JSON.stringify(list, null, 2));
console.log('Saved 47 hadiths from Book 85');

