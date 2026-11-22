import fs from 'fs';

const allSrc = JSON.parse(fs.readFileSync('scratch/b7_all_src.json', 'utf8'));

// Part 1: Hadiths 1 to 45
const p1 = allSrc.slice(0, 45);
fs.writeFileSync('scratch/b7_p1_raw.json', JSON.stringify(p1, null, 2), 'utf8');

// Part 2: Hadiths 46 to 93
const p2 = allSrc.slice(45);
fs.writeFileSync('scratch/b7_p2_raw.json', JSON.stringify(p2, null, 2), 'utf8');

console.log('Saved b7_p1_raw.json (45 hadiths) and b7_p2_raw.json (48 hadiths).');
