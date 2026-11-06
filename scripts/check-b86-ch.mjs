import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-86.json', 'utf8'));

console.log('Chapters count:', b.chapters.length);
b.chapters.forEach((c, i) => {
  console.log(`Idx ${i}: num=${c.num}, title="${c.title}", arabicTitle="${c.arabicTitle?.slice(0, 30)}"`);
});

// Check hadiths chapterIds
const chapterIdsInHadiths = new Set(b.hadiths.map(h => h.chapterId));
console.log('\nChapterIds referenced by hadiths:', Array.from(chapterIdsInHadiths).sort((a,b)=>a-b));

