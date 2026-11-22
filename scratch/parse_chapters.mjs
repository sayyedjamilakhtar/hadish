import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');

// Parse chapters
const chRegex = /<center><FONT COLOR=#089394 SIZE="4">\s*<a name="([^"]+)">Chapter\s*(\d+|I)\s*:\s*([^<]+)<\/a>\s*<\/center><\/FONT>/gi;

let m;
const chapters = [];
while ((m = chRegex.exec(html)) !== null) {
  chapters.push({
    anchor: m[1],
    numStr: m[2],
    title: m[3].replace(/\s+/g, ' ').trim(),
    index: m.index
  });
}

console.log('Total chapters parsed:', chapters.length);
chapters.forEach((c, idx) => {
  console.log(`Ch ${idx + 1} (${c.numStr}): ${c.title.slice(0, 60)}`);
});
