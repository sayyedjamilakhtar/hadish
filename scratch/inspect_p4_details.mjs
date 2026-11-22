import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

for (let id = 196; id <= 255; id++) {
  const h = src.find(x => x.id === id);
  console.log(`=== HADITH ${id} (Global ${h.globalNum}, Ch ${h.chapterNum}) ===`);
  console.log(`ENG: ${(h.eng || '').slice(0, 160).replace(/\n/g, ' ')}...`);
  console.log(`ARA: ${(h.ara || '').slice(0, 90)}...`);
}
