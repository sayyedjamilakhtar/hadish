import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec7.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec7.json', 'utf8'));
const ab = JSON.parse(fs.readFileSync('scratch/ahmedbaset_book7.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));
const existingB7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));

console.log('--- Counts ---');
console.log('eng.hadiths count:', eng.hadiths ? eng.hadiths.length : 'none');
console.log('ara.hadiths count:', ara.hadiths ? ara.hadiths.length : 'none');
console.log('ab count:', Array.isArray(ab) ? ab.length : typeof ab);
console.log('existingB7.hadiths count:', existingB7.hadiths ? existingB7.hadiths.length : 'none');

if (eng.hadiths && eng.hadiths.length > 0) {
  console.log('First eng:', eng.hadiths[0].hadithnumber, eng.hadiths[0].reference);
  console.log('Last eng:', eng.hadiths[eng.hadiths.length - 1].hadithnumber, eng.hadiths[eng.hadiths.length - 1].reference);
}

if (ab && Array.isArray(ab)) {
  console.log('First ab:', ab[0]);
  // Check chapters in ab
  const abChapters = new Set(ab.map(x => x.chapterId || x.chapter || x.chapterNumber));
  console.log('ab unique chapters:', abChapters.size);
} else if (ab && typeof ab === 'object') {
  console.log('ab keys:', Object.keys(ab));
  if (ab.hadiths) {
    console.log('ab.hadiths length:', ab.hadiths.length);
    console.log('First ab.hadiths:', ab.hadiths[0]);
  }
}

// Check existing Book 7 chapters
console.log('existingB7.chapters:', JSON.stringify(existingB7.chapters, null, 2));

// Check Urdu hadiths matching Book 7 range (1941 to 2033 or around there)
const urdSample = urd.hadiths.filter(h => h.hadithnumber >= 1940 && h.hadithnumber <= 2040);
console.log(`Found ${urdSample.length} urd hadiths in 1940-2040 range`);
if (urdSample.length > 0) {
  console.log('First urdSample:', urdSample[0].hadithnumber);
}
