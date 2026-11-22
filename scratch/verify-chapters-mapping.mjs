import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book5_52_chapters.json', 'utf8'));
const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

for (let ch of chaps) {
  const hFirst = src.find(x => x.id === ch.hadithNums[0]);
  const hLast = src.find(x => x.id === ch.hadithNums[ch.hadithNums.length - 1]);
  console.log(`Ch ${ch.num}: ${ch.title} | Hadiths ${ch.hadithNums[0]}..${ch.hadithNums[ch.hadithNums.length - 1]} (${ch.hadithNums.length})`);
  console.log(`   Start: ${(hFirst?.eng || '').slice(0, 60)}...`);
  console.log(`   End:   ${(hLast?.eng || '').slice(0, 60)}...`);
}
