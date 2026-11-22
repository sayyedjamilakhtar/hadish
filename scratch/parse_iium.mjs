import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_1.html', 'utf8');

// Chapter regex: <a name="001_b1">Chapter 1 : ...</a>
// Some chapters might span across newlines or have different anchor formats
const chapterMatches = [];
const chRegex = /<a\s+name=["']?([^"'>]+)["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
let m;
while ((m = chRegex.exec(html)) !== null) {
  chapterMatches.push({
    pos: m.index,
    anchor: m[1],
    num: parseInt(m[2], 10),
    title: m[3].replace(/\s+/g, ' ').trim()
  });
}

console.log('Total chapter tags matched:', chapterMatches.length);
if (chapterMatches.length > 0) {
  console.log('First 5 chapters:', chapterMatches.slice(0, 5));
  console.log('Last 5 chapters:', chapterMatches.slice(-5));
}

// Also check for hadith markers: Book 001, Number 0001:
const hadithMatches = [];
const hRegex = /Book\s+001,\s*Number\s+(\d+):/gi;
let hm;
while ((hm = hRegex.exec(html)) !== null) {
  hadithMatches.push({
    pos: hm.index,
    num: parseInt(hm[1], 10)
  });
}

console.log('Total hadith markers found:', hadithMatches.length);
if (hadithMatches.length > 0) {
  console.log('First 3 hadiths:', hadithMatches.slice(0, 3));
  console.log('Last 3 hadiths:', hadithMatches.slice(-3));
}
