import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));

const refNums = currentB5.hadiths.map(h => {
  const m = h.reference.match(/\d+$/);
  return m ? parseInt(m[0], 10) : null;
});

console.log('Count:', refNums.length);
console.log('First 5 refNums:', refNums.slice(0, 5));
console.log('Last 5 refNums:', refNums.slice(refNums.length - 5));

let isMonotonic = true;
for (let i = 0; i < refNums.length - 1; i++) {
  if (refNums[i+1] <= refNums[i]) {
    console.log(`Non-monotonic at index ${i}: ${refNums[i]} -> ${refNums[i+1]}`);
    isMonotonic = false;
  }
}
console.log('Is strictly monotonic:', isMonotonic);
