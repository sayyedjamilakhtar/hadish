import fs from 'fs';

const araSec = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));
console.log('araSec keys:', Object.keys(araSec));
console.log('sample hadith 0:', araSec.hadiths[0]);
// check if any hadith has chapter object or chapter title
let hasChap = araSec.hadiths.some(h => h.chapter || h.chapterTitle || h.chapterName);
console.log('hasChap in araSec:', hasChap);
