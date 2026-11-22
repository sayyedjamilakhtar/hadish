import fs from 'fs';

const engSec = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));
console.log('sample hadith 0:', engSec.hadiths[0]);
console.log('sample hadith 68:', engSec.hadiths[68]);
