import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

// Check each chapter title against hadith text around its start
chaps.forEach(c => {
  const hStart = src.find(x => x.id === c.range[0]);
  const hPrev = c.range[0] > 1 ? src.find(x => x.id === c.range[0] - 1) : null;
  const hNext = src.find(x => x.id === c.range[0] + 1);
  console.log(`\n--- Ch ${c.num}: ${c.title} (current range: ${c.range[0]}..${c.range[1]}) ---`);
  if (hPrev) console.log(`  [${hPrev.id}]: ${(hPrev.eng || '').slice(0, 70).replace(/\n/g, ' ')}`);
  if (hStart) console.log(`* [${hStart.id}]: ${(hStart.eng || '').slice(0, 70).replace(/\n/g, ' ')}`);
  if (hNext) console.log(`  [${hNext.id}]: ${(hNext.eng || '').slice(0, 70).replace(/\n/g, ' ')}`);
});
