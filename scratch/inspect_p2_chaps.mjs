import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

chaps.forEach(c => {
  console.log(`Ch ${c.num} [${c.range[0]}..${c.range[1]}]: ${c.title} | ${c.hinglishTitle}`);
});
