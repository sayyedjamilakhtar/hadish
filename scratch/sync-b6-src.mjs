import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));
const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

const hadithToChap = {};
for (const c of chaps) {
  for (const hid of c.hadithNums) {
    hadithToChap[hid] = c.num;
  }
}

for (const h of src) {
  h.chapterNum = hadithToChap[h.id];
  h.globalNum = 1562 + h.id; // globalNum is 1563..1940
}

fs.writeFileSync('scratch/b6_all_src.json', JSON.stringify(src, null, 2), 'utf8');
console.log('Successfully synced chapterNum and globalNum in b6_all_src.json!');
