import fs from 'fs';

const b24 = JSON.parse(fs.readFileSync('data/bukhari/book-24.json', 'utf8'));

fs.writeFileSync('scripts/b24-dump.json', JSON.stringify({
  chapters: b24.chapters,
  hadiths: b24.hadiths.map(h => ({
    id: h.id,
    ref: h.reference,
    chapterNum: h.chapterNum,
    narrator: h.narrator,
    englishText: h.englishText,
    hinglishText: h.hinglishText
  }))
}, null, 2));

console.log('Exported b24-dump.json with', b24.hadiths.length, 'hadiths');

