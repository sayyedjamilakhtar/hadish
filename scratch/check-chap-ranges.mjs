import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book5_52_chapters.json', 'utf8'));

for (let i = 31; i <= 43; i++) {
  const c = chaps[i];
  if (!c) continue;
  console.log(`Ch ${c.num}: ${c.title} (Hadiths ${c.hadithNums[0]}..${c.hadithNums[c.hadithNums.length-1]}, count: ${c.hadithNums.length})`);
}
