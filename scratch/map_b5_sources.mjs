import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
const eng = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec5.json', 'utf8'));
const urdRaw = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

console.log('Current B5 hadiths:', currentB5.hadiths.length);
console.log('eng_sec5 hadiths:', eng.hadiths.length);

const urdMap = new Map();
for (const h of urdRaw.hadiths) {
  urdMap.set(h.hadithnumber, h.text);
}

// Build a map of eng and ara by reference { book: 5, hadith: X }
const engByInBook = new Map();
for (const h of eng.hadiths) {
  engByInBook.set(h.reference.hadith, h);
}

const araByInBook = new Map();
for (const h of ara.hadiths) {
  araByInBook.set(h.reference.hadith, h);
}

console.log('Eng in-book entries count:', engByInBook.size);

// Check if all 1..402 in currentB5 match engByInBook
let matched = 0;
let unmatched = [];
for (let id = 1; id <= 402; id++) {
  if (engByInBook.has(id)) {
    matched++;
  } else {
    unmatched.push(id);
  }
}

console.log(`Matched by inBook ID: ${matched} / 402`);
console.log('Unmatched IDs:', unmatched);
