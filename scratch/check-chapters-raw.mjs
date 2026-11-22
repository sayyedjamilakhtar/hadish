import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));

console.log('Top keys of eng_sec6:', Object.keys(eng));
console.log('metadata:', eng.metadata);

// Check if any hadiths have chapter info or if there's a chapter list
const sample = eng.hadiths[0];
console.log('Sample hadith keys:', Object.keys(sample));
console.log('Sample hadith:', sample);
