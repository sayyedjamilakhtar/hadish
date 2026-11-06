import fs from 'fs';

const idx = JSON.parse(fs.readFileSync('data/bukhari/index.json', 'utf8'));
idx.slice(48, 65).forEach(b => {
  console.log(`${b.num}: ${b.title} | ${b.arabicTitle} | ${b.nameHinglish}`);
});
console.log('Total books in index.json:', idx.length);
