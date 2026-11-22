import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

for (let id = 270; id <= 285; id++) {
  const h = src.find(x => x.id === id);
  console.log(`ID ${id}: Global: ${h.hadithnumber}, Ch: ${h.chapterNum}, text: ${(h.eng || '').slice(0, 80)}`);
}
