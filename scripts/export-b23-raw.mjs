import fs from 'fs';

const b23 = JSON.parse(fs.readFileSync('data/bukhari/book-23.json', 'utf8'));

fs.writeFileSync('scripts/b23-dump.json', JSON.stringify({
  chapters: b23.chapters,
  hadiths: b23.hadiths.map(h => ({
    id: h.id,
    ref: h.reference,
    chapterNum: h.chapterNum,
    narrator: h.narrator,
    englishText: h.englishText,
    hinglishText: h.hinglishText
  }))
}, null, 2));

console.log('Exported b23-dump.json with', b23.hadiths.length, 'hadiths');

