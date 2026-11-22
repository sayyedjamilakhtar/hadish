import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));

const refs = new Set(eng.hadiths.map(h => h.reference?.hadith));
const missing = [];
for (let i = 1; i <= 378; i++) {
  if (!refs.has(i)) {
    missing.push(i);
  }
}
console.log('Missing in-book hadith numbers:', missing);

// Also let's check existing data/muslim/book-6.json
const b6 = JSON.parse(fs.readFileSync('data/muslim/book-6.json', 'utf8'));
console.log('Existing b6 hadiths count:', b6.hadiths?.length);
const b6Hadith32 = b6.hadiths.find(h => h.id === missing[0] || h.inBookRef?.includes(`Hadith ${missing[0]}`));
console.log('In existing b6, missing number item:', b6Hadith32);
