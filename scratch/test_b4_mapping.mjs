import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');

// Parse chapters 1 to 43 from IIUM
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

const ch1to43 = rawChapters.slice(0, 43);
const ch44Pos = rawChapters[43].pos;

const chaptersWithHadiths = [];
for (let i = 0; i < ch1to43.length; i++) {
  const currentCh = ch1to43[i];
  const nextPos = (i + 1 < ch1to43.length) ? ch1to43[i + 1].pos : ch44Pos;
  const slice = html.slice(currentCh.pos, nextPos);
  
  const hadithMatches = [...slice.matchAll(/Book 4, Number (\d+)/gi)].map(x => parseInt(x[1], 10));
  chaptersWithHadiths.push({
    num: i + 1,
    title: currentCh.title,
    iiumNums: hadithMatches
  });
}

// Now let's map IIUM hadith number to our 1..322 IDs:
// In IIUM, hadiths go from 735 to 1055.
// Let's check how IIUM numbers correspond to eng_sec4.
const sec4 = JSON.parse(fs.readFileSync('scratch/eng_sec4.json', 'utf8'));
console.log('IIUM Ch 1 hadiths:', chaptersWithHadiths[0].iiumNums);
console.log('IIUM Ch 43 hadiths:', chaptersWithHadiths[42].iiumNums);
