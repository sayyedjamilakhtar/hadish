import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

console.log('Total hadiths:', raw.length);
console.log('Total chapters:', chaps.length);

// Let's print out the titles of all 57 chapters
chaps.forEach((c, idx) => {
  console.log(`${idx + 1}. [${c.range[0]}..${c.range[1]}] ${c.title}`);
});
