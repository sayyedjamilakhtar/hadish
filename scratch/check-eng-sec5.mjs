import fs from 'fs';

const engSec5 = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));

// Find any chapter info in engSec5
for (let i = 230; i <= 310; i++) {
  const h = engSec5.hadiths[i];
  if (!h) continue;
  console.log(`idx: ${i}, hadithNum: ${h.hadithnumber}, inBook: ${h.reference?.hadith}, text: ${(h.text || '').slice(0, 70)}`);
}
