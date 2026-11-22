import fs from 'fs';

const araSec5 = JSON.parse(fs.readFileSync('scratch/ara_sec5.json', 'utf8'));

for (let i = 240; i <= 315; i++) {
  const h = araSec5.hadiths[i];
  if (!h) continue;
  const araSnippet = (h.text || '').slice(0, 100);
  console.log(`idx: ${i}, hadithNum: ${h.hadithnumber}, inBook: ${h.reference?.hadith}, text: ${araSnippet}`);
}
