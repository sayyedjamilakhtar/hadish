import fs from 'fs';
const b82 = JSON.parse(fs.readFileSync('data/bukhari/book-82.json', 'utf8'));
const list = b82.hadiths.map(h => ({
  id: h.id,
  globalNum: h.globalNum,
  chapterNum: h.chapterNum,
  narrator: h.narrator,
  narratorEnglish: h.narratorEnglish,
  text: h.englishText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}));
fs.writeFileSync('scripts/temp-b82-hadiths.json', JSON.stringify(list, null, 2));
console.log('Saved 26 hadiths from Book 82');

