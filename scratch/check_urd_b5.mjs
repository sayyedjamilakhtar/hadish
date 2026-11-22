import fs from 'fs';

const urdRaw = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));
const eng = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));

console.log('Total urd hadiths:', urdRaw.hadiths.length);
const urdMap = new Map();
for (const h of urdRaw.hadiths) {
  urdMap.set(h.hadithnumber, h.text);
}

let found = 0;
let missing = [];
for (const h of eng.hadiths) {
  if (urdMap.has(h.hadithnumber)) {
    found++;
  } else {
    missing.push(h.hadithnumber);
  }
}

console.log(`Found Urdu for ${found} / ${eng.hadiths.length} hadiths.`);
console.log('Missing Urdu count:', missing.length);
if (missing.length > 0) {
  console.log('Missing numbers:', missing);
}
