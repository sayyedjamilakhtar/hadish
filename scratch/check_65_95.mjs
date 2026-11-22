import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

for (let id = 65; id <= 95; id++) {
  const h = src.find(x => x.id === id);
  console.log(`[${id}] ${(h.eng || '').slice(0, 100).replace(/\n/g, ' ')}`);
}
