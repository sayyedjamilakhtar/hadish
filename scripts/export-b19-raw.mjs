import fs from 'fs';

const b19 = JSON.parse(fs.readFileSync('data/bukhari/book-19.json', 'utf8'));

fs.writeFileSync('scripts/b19-dump.json', JSON.stringify({
  chapters: b19.chapters,
  hadiths: b19.hadiths.map(h => ({
    id: h.id,
    ref: h.reference,
    chapterNum: h.chapterNum,
    narrator: h.narrator,
    englishText: h.englishText,
    hinglishText: h.hinglishText
  }))
}, null, 2));

console.log('Exported b19-dump.json with', b19.hadiths.length, 'hadiths');

