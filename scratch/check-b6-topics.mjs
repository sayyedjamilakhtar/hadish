import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));

console.log('Total hadiths in src:', src.length);

// Let's print out the hadiths where major topic transitions occur
for (let id = 1; id <= 378; id++) {
  const h = src.find(x => x.id === id);
  const eng = (h.eng || '').slice(0, 90).replace(/\n/g, ' ');
  // Print every 10th or specific key hadiths
  if (id === 1 || id === 15 || id === 21 || id === 35 || id === 46 || id === 68 || id === 86 || id === 105 || id === 121 || id === 150 || id === 180 || id === 210 || id === 250 || id === 280 || id === 320 || id === 350 || id === 370 || id === 378) {
    console.log(`[${id}] ${eng}`);
  }
}
