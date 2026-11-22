import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

console.log('eng count:', eng.hadiths?.length);
console.log('ara count:', ara.hadiths?.length);

const engFirst = eng.hadiths[0];
const engLast = eng.hadiths[eng.hadiths.length - 1];

console.log('eng first hadith:', {
  hadithnumber: engFirst.hadithnumber,
  arabicnumber: engFirst.arabicnumber,
  reference: engFirst.reference,
  text: engFirst.text?.slice(0, 80)
});

console.log('eng last hadith:', {
  hadithnumber: engLast.hadithnumber,
  arabicnumber: engLast.arabicnumber,
  reference: engLast.reference,
  text: engLast.text?.slice(0, 80)
});

// Check urd coverage
let matchedUrd = 0;
for (const h of eng.hadiths) {
  const u = urd.hadiths.find(x => x.hadithnumber === h.hadithnumber);
  if (u) matchedUrd++;
}
console.log(`Matched Urdu hadiths: ${matchedUrd} / ${eng.hadiths.length}`);
