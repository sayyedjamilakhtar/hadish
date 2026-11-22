import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

chaps.forEach((c, idx) => {
  console.log(`${idx + 1}. [${c.range[0]}..${c.range[1]}] ${c.title}`);
});
