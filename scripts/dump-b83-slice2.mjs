import fs from 'fs';
const b83 = JSON.parse(fs.readFileSync('data/bukhari/book-83.json', 'utf8'));
const list = b83.hadiths.slice(42, 84).map(h => ({
  id: h.id,
  globalNum: h.globalNum,
  chapterNum: h.chapterNum,
  narrator: h.narrator,
  narratorEnglish: h.narratorEnglish,
  text: h.englishText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}));
fs.writeFileSync('scripts/temp-b83-slice2.json', JSON.stringify(list, null, 2));
console.log('Saved slice 2 with', list.length, 'hadiths. First ID:', list[0].id, 'Last ID:', list[list.length-1].id);

