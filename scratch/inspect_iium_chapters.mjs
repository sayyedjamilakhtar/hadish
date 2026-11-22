import fs from 'fs';

const html4 = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const html4a = fs.readFileSync('scratch/iium_4a.html', 'utf8');

function extractChapters(html, sourceName) {
  const chRegex = /Chapter\s+(\d+)\s*:\s*([^<\n\r]+)/gi;
  const chapters = [];
  let m;
  while ((m = chRegex.exec(html)) !== null) {
    const chNum = parseInt(m[1], 10);
    const title = m[2].trim();
    const idx = m.index;
    chapters.push({ chNum, title, idx, source: sourceName });
  }
  return chapters;
}

const chs4 = extractChapters(html4, '4');
const chs4a = extractChapters(html4a, '4a');

console.log('Chapters in 4:', chs4.length);
console.log('Chapters in 4a:', chs4a.length);

const masajidChaptersIn4 = chs4.filter(c => c.chNum >= 44);
console.log('\nChapters 44-50 in IIUM 4:');
for (const c of masajidChaptersIn4) {
  console.log(`Ch ${c.chNum}: ${c.title}`);
}

console.log('\nChapters in IIUM 4a (first 30):');
for (const c of chs4a.slice(0, 30)) {
  console.log(`Ch ${c.chNum}: ${c.title}`);
}
