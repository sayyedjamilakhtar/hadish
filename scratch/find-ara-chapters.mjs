import fs from 'fs';

const ara = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));

console.log('Total ara hadiths:', ara.hadiths.length);
// Let's inspect hadiths where arabicnumber ends in .01 or text has باب
let babCount = 0;
for (let i = 0; i < ara.hadiths.length; i++) {
  const h = ara.hadiths[i];
  if (h.arabicnumber && h.arabicnumber.endsWith('.01')) {
    babCount++;
    console.log(`[${h.reference?.hadith}] arabicnumber: ${h.arabicnumber}, hadithnumber: ${h.hadithnumber}`);
  }
}
console.log('Total .01 hadiths (Nawawi chapter boundaries):', babCount);
