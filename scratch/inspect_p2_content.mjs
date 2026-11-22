import fs from 'fs';

const p2 = JSON.parse(fs.readFileSync('scratch/b7_p2_raw.json', 'utf8'));
console.log('Part 2 hadiths count:', p2.length);

p2.forEach((h, idx) => {
  console.log(`[${idx+46}] ID:${h.id} Global:${h.globalNum} Ch:${h.chapterNum} Ref:${h.stickyRef}`);
  console.log(`   Eng: ${h.englishText.substring(0, 120)}...`);
});
