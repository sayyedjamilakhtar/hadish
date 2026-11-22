import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book5_52_chapters.json', 'utf8'));
const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

const hadithToChap = {};
for (const c of chaps) {
  for (const hid of c.hadithNums) {
    hadithToChap[hid] = c.num;
  }
}

for (const h of src) {
  h.chapterNum = hadithToChap[h.id];
}

fs.writeFileSync('scratch/b5_all_src.json', JSON.stringify(src, null, 2), 'utf8');
console.log('Updated b5_all_src.json chapter numbers successfully!');
