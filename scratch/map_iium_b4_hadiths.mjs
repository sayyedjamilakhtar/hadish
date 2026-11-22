import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');

// Parse chapters 1 to 43
// Find chapter positions
const chRegex = /<center><FONT COLOR=#089394 SIZE="4">\s*<a name="([^"]+)">Chapter\s*(\d+|I)\s*:\s*([^<]+)<\/a>\s*<\/center><\/FONT>/gi;

let m;
const rawChapters = [];
while ((m = chRegex.exec(html)) !== null) {
  rawChapters.push({
    anchor: m[1],
    numStr: m[2],
    title: m[3].replace(/\s+/g, ' ').trim(),
    pos: m.index
  });
}

// Filter to chapters 1 to 43
const ch1to43 = rawChapters.slice(0, 43);
const ch44Pos = rawChapters[43] ? rawChapters[43].pos : html.length;

// For each chapter, extract the text slice up to next chapter
const chaptersWithHadiths = [];
for (let i = 0; i < ch1to43.length; i++) {
  const currentCh = ch1to43[i];
  const nextPos = (i + 1 < ch1to43.length) ? ch1to43[i + 1].pos : ch44Pos;
  const slice = html.slice(currentCh.pos, nextPos);
  
  const hadithMatches = [...slice.matchAll(/Book 4, Number (\d+)/gi)].map(x => parseInt(x[1], 10));
  chaptersWithHadiths.push({
    chapterIndex: i + 1,
    title: currentCh.title,
    iiumHadiths: hadithMatches
  });
}

console.log('Chapters 1 to 43 parsed with hadiths:');
chaptersWithHadiths.forEach(c => {
  const h = c.iiumHadiths;
  console.log(`Ch ${c.chapterIndex}: [${h[0] || 'none'} - ${h[h.length - 1] || 'none'}] (${h.length} hadiths) - ${c.title.slice(0, 50)}`);
});

const totalIiumHadiths = chaptersWithHadiths.reduce((acc, c) => acc + c.iiumHadiths.length, 0);
console.log('Total IIUM hadiths in Ch 1-43:', totalIiumHadiths);
