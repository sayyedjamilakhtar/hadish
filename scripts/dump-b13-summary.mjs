import fs from 'fs';

const d = JSON.parse(fs.readFileSync('data/bukhari/book-13.json', 'utf8'));

const hadithSummary = d.hadiths.map(h => ({
  id: h.id,
  globalNum: h.globalNum,
  chapterNum: h.chapterNum,
  narrator: h.narrator,
  narratorEnglish: h.narratorEnglish,
  arabicStart: h.arabicText.slice(0, 80),
  hinglishSnippet: h.hinglishText.replace(/<[^>]+>/g, '').slice(0, 150),
  englishSnippet: h.englishText.replace(/<[^>]+>/g, '').slice(0, 150),
}));

fs.writeFileSync('scripts/b13-summary.json', JSON.stringify(hadithSummary, null, 2), 'utf8');
console.log('Saved b13 summary.');

