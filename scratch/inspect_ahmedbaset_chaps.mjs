import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scratch/ahmedbaset_book6.json', 'utf8'));

// Check chapters in raw
let currentChap = null;
let chapMap = [];
raw.forEach((h, idx) => {
  const inBookId = idx + 1;
  const cTitle = h.chapter?.english || h.chapterTitle || '';
  const cAra = h.chapter?.arabic || '';
  if (cTitle && cTitle !== currentChap) {
    currentChap = cTitle;
    chapMap.push({ inBookId, title: cTitle, ara: cAra });
  }
});

console.log(`Found ${chapMap.length} chapter transitions in ahmedbaset_book6:`);
chapMap.slice(5, 20).forEach(c => {
  console.log(`ID ${c.inBookId}: ${c.title}`);
});
