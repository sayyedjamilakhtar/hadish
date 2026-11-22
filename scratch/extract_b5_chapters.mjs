import fs from 'fs';

const html4 = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const html4a = fs.readFileSync('scratch/iium_4a.html', 'utf8');

// Combine both
const fullHtml = html4 + '\n' + html4a;

// Extract all chapters from 44 to 94
const chapterBlocks = [];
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

console.log(`Found ${matches.length} chapter headers between 44 and 94.`);

// Now extract hadith ranges for each chapter
for (let i = 0; i < matches.length; i++) {
  const current = matches[i];
  const next = matches[i+1];
  const chunk = next ? fullHtml.slice(current.index, next.index) : fullHtml.slice(current.index, fullHtml.indexOf('Chapter 95'));
  const hadithNums = [...chunk.matchAll(/Book\s+\d+,\s*Number\s+(\d+):/gi)].map(m => parseInt(m[1], 10));
  chapterBlocks.push({
    b5ChapterNum: i + 1,
    iiumChapterNum: current.chNum,
    title: current.title,
    hadithCount: hadithNums.length,
    firstHadith: hadithNums[0],
    lastHadith: hadithNums[hadithNums.length - 1],
    allHadiths: hadithNums
  });
}

console.log(`Extracted ${chapterBlocks.length} chapters.`);
for (const c of chapterBlocks) {
  console.log(`B5 Ch ${c.b5ChapterNum} (IIUM ${c.iiumChapterNum}): ${c.title.slice(0, 60)}... (${c.hadithCount} hadiths, [${c.firstHadith}..${c.lastHadith}])`);
}

const totalHadithsInChapters = chapterBlocks.reduce((sum, c) => sum + c.hadithCount, 0);
console.log('Total hadiths across all 51 chapters:', totalHadithsInChapters);
