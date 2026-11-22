import fs from 'fs';

const engSec = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));
console.log('engSec keys:', Object.keys(engSec));
if (engSec.hadiths) {
  console.log('hadiths count:', engSec.hadiths.length);
  // find unique chapter ids / titles
  let chaps = new Map();
  engSec.hadiths.forEach(h => {
    const chId = h.chapterId || h.chapterNumber || h.reference?.book;
    if (h.chapter) {
      chaps.set(h.chapter.chapterNumber || h.chapter.id || h.chapterId, h.chapter);
    }
  });
  console.log('unique chapters from engSec:', chaps.size);
  for (let [k, v] of chaps.entries()) {
    console.log(k, v);
    if (chaps.size > 10 && k > 10) break;
  }
}
