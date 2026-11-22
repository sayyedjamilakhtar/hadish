import fs from 'fs';

const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
console.log('Type of idx:', Array.isArray(idx) ? 'array' : typeof idx);
if (Array.isArray(idx)) {
  console.log('Count:', idx.length);
  console.log('Sample 0:', idx[0]);
  console.log('Book 6:', idx.find(b => b.bookNum === 6 || b.id === 6 || b.bookNumber === 6));
} else {
  console.log('Keys:', Object.keys(idx));
}
