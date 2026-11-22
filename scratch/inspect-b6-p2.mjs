import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

for (let id = 66; id <= 130; id++) {
  const h = src.find(x => x.id === id);
  console.log(`[${id}] Ch ${h.chapterNum} | ${(h.eng || '').slice(0, 90).replace(/\n/g, ' ')}`);
}
