import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

// Print each hadith with ID and first 70 chars to identify chapter boundaries
for (let id = 240; id <= 402; id++) {
  const h = src.find(x => x.id === id);
  console.log(`[${id}] ${(h.eng || '').slice(0, 85).replace(/\n/g, ' ')}`);
}
