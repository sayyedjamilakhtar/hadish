import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

console.log('Current B5 hadiths:', currentB5.hadiths.length);

const urdMap = new Map(urd.hadiths.map(h => [h.hadithnumber, h.text]));

let matchedGlobal = 0;
let matchedRef = 0;
for (const h of currentB5.hadiths) {
  const m = h.reference.match(/\d+$/);
  const refNum = m ? parseInt(m[0], 10) : null;
  if (urdMap.has(h.globalNum)) matchedGlobal++;
  if (refNum && urdMap.has(refNum)) matchedRef++;
}

console.log('Matched by h.globalNum in urd:', matchedGlobal);
console.log('Matched by h.reference number in urd:', matchedRef);
