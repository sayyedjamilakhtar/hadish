import fs from 'fs';

const allSrc = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

for (let i = 180; i < 240; i++) {
  const h = allSrc[i];
  const firstSent = (h.eng || '').split('.')[0];
  console.log(`[${h.id} | G:${h.hadithnumber} | Ch:${h.chapterNum}] ${firstSent.slice(0, 80)}`);
}
