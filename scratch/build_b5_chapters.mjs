import fs from 'fs';

const html4 = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const html4a = fs.readFileSync('scratch/iium_4a.html', 'utf8');
const fullHtml = html4 + '\n' + html4a;

const chRegex = /<center><FONT COLOR=#089394 SIZE="4">\s*<a name="[^"]*">Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>\s*<\/center><\/FONT>/gi;

let match;
const matches = [];
while ((match = chRegex.exec(fullHtml)) !== null) {
  const chNum = parseInt(match[1], 10);
  if (chNum >= 44 && chNum <= 94) {
    matches.push({
      chNum,
      title: match[2].replace(/[\n\r]+/g, ' ').replace(/\s+/g, ' ').trim(),
      index: match.index
    });
  }
}

const chapters = [];
let localHadithCursor = 1;

for (let i = 0; i < matches.length; i++) {
  const current = matches[i];
  const next = matches[i+1];
  const chunk = next ? fullHtml.slice(current.index, next.index) : fullHtml.slice(current.index, fullHtml.indexOf('Chapter 95'));
  const count = [...chunk.matchAll(/Book\s+\d+,\s*Number\s+(\d+):/gi)].length;
  
  const hadithNums = [];
  for (let k = 0; k < count; k++) {
    hadithNums.push(localHadithCursor++);
  }

  chapters.push({
    num: i + 1,
    iiumNum: current.chNum,
    title: current.title,
    hadithNums: hadithNums
  });
}

console.log('Built chapters count:', chapters.length);
console.log('Total hadith numbers mapped:', chapters.flatMap(c => c.hadithNums).length);
console.log('First chapter:', chapters[0]);
console.log('Last chapter:', chapters[chapters.length - 1]);

fs.writeFileSync('scratch/b5_raw_chapters.json', JSON.stringify(chapters, null, 2), 'utf8');
