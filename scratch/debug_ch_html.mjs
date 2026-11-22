import fs from 'fs';
const html = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

const engTitles = [...html.matchAll(/<div class=englishchapter>([\s\S]*?)<\/div>/g)].map(m => m[1].replace(/^Chapter:\s*/i, '').trim());
const araTitles = [...html.matchAll(/<div class="arabicchapter arabic">([\s\S]*?)<\/div>/g)].map(m => m[1].replace(/‏/g, '').trim());

console.log('engTitles count:', engTitles.length);
console.log('araTitles count:', araTitles.length);

for (let i = 0; i < Math.min(engTitles.length, araTitles.length); i++) {
  console.log(`Ch ${i+1}: ${engTitles[i]} | Arabic: ${araTitles[i]}`);
}
