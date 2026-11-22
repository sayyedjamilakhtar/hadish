import fs from 'fs';

const html4a = fs.readFileSync('scratch/iium_4a.html', 'utf8');
const html4b = fs.readFileSync('scratch/iium_4b.html', 'utf8');

function extractChaptersWithHadiths(html, sourceName) {
  const parts = html.split(/<center><FONT COLOR=#089394 SIZE="4">\s*<a name="[^"]*">Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>\s*<\/center><\/FONT>/gi);
  const result = [];
  // parts[0] is preamble
  for (let i = 1; i < parts.length; i += 3) {
    const chNum = parseInt(parts[i], 10);
    const title = parts[i+1].replace(/[\n\r]+/g, ' ').trim();
    const content = parts[i+2];
    const hadithMatches = [...content.matchAll(/Book\s+\d+,\s*Number\s+(\d+):/gi)].map(m => parseInt(m[1], 10));
    result.push({ chNum, title, hadithMatches, source: sourceName });
  }
  return result;
}

const list4a = extractChaptersWithHadiths(html4a, '4a');
const list4b = extractChaptersWithHadiths(html4b, '4b');

console.log('Chapters in 4a (last 15):');
for (const c of list4a.slice(list4a.length - 15)) {
  console.log(`Ch ${c.chNum}: ${c.title} (hadiths: ${c.hadithMatches.length}) [${c.hadithMatches[0]}..${c.hadithMatches[c.hadithMatches.length-1]}]`);
}

console.log('\nChapters in 4b (first 10):');
for (const c of list4b.slice(0, 10)) {
  console.log(`Ch ${c.chNum}: ${c.title} (hadiths: ${c.hadithMatches.length}) [${c.hadithMatches[0]}..${c.hadithMatches[c.hadithMatches.length-1]}]`);
}
