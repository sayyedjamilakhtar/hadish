import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

console.log('=== PART 7: Hadiths 356 to 402 ===');
for (let id = 356; id <= 402; id++) {
  const h = src.find(x => x.id === id);
  if (!h) {
    console.log(`Hadith ${id} NOT FOUND!`);
    continue;
  }
  const eng = (h.eng || '').slice(0, 110).replace(/\n/g, ' ');
  console.log(`[${h.id}] Ch ${h.chapterNum} | Global: ${h.hadithnumber} | ${eng}`);
}
