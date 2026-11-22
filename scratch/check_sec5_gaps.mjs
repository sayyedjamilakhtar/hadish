import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec5.json', 'utf8'));

console.log('Eng hadiths:', eng.hadiths.length);
console.log('Ara hadiths:', ara.hadiths.length);

const engNums = eng.hadiths.map(h => h.hadithnumber);
const araNums = ara.hadiths.map(h => h.hadithnumber);

let mismatched = 0;
for (let i = 0; i < eng.hadiths.length; i++) {
  if (engNums[i] !== araNums[i]) {
    mismatched++;
  }
}
console.log('Mismatched hadith numbers between eng and ara:', mismatched);

let gaps = [];
for (let i = 0; i < engNums.length - 1; i++) {
  if (engNums[i+1] !== engNums[i] + 1) {
    gaps.push({ from: engNums[i], to: engNums[i+1], skipped: engNums[i+1] - engNums[i] - 1 });
  }
}
console.log('Gaps in hadith numbers in section 5:', gaps);
console.log('Min hadithnumber:', Math.min(...engNums));
console.log('Max hadithnumber:', Math.max(...engNums));
console.log('Total span:', Math.max(...engNums) - Math.min(...engNums) + 1);
