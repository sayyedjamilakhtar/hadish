import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));
const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));

console.log('--- scratch/eng_sec5.json ---');
console.log('Count:', eng.hadiths.length);
console.log('First hadith:', eng.hadiths[0].hadithnumber, eng.hadiths[0].reference);
console.log('Last hadith:', eng.hadiths[eng.hadiths.length-1].hadithnumber, eng.hadiths[eng.hadiths.length-1].reference);

console.log('\n--- current data/muslim/book-5.json ---');
console.log('Count:', currentB5.hadiths.length);
console.log('First hadith:', currentB5.hadiths[0].id, currentB5.hadiths[0].globalNum, currentB5.hadiths[0].reference);
console.log('Last hadith:', currentB5.hadiths[currentB5.hadiths.length-1].id, currentB5.hadiths[currentB5.hadiths.length-1].globalNum, currentB5.hadiths[currentB5.hadiths.length-1].reference);

// Check difference
const engNums = new Set(eng.hadiths.map(h => h.hadithnumber));
const curNums = new Set(currentB5.hadiths.map(h => {
  const m = h.reference.match(/\d+$/);
  return m ? parseInt(m[0], 10) : null;
}).filter(Boolean));

console.log('\nNumbers in curNums but not engNums:');
const diff1 = [...curNums].filter(x => !engNums.has(x));
console.log('Count:', diff1.length, diff1.slice(0, 10));

console.log('\nNumbers in engNums but not curNums:');
const diff2 = [...engNums].filter(x => !curNums.has(x));
console.log('Count:', diff2.length, diff2.slice(0, 10));
