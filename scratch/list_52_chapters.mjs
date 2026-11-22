import fs from 'fs';

const rawChapters = JSON.parse(fs.readFileSync('scratch/b5_raw_chapters.json', 'utf8'));

for (const c of rawChapters) {
  console.log(`Ch ${c.num} (hadiths: ${c.hadithNums.length}, [${c.hadithNums[0]}..${c.hadithNums[c.hadithNums.length-1]}]) -> ${c.title}`);
}
