import fs from 'fs';

function parseFile(filename) {
  const html = fs.readFileSync(filename, 'utf8');
  // Match chapters: <a name="(\d+_b1)">Chapter (\d+) : ([^<]+)</a>
  const chRegex = /<a\s+name=["']?([^"'>]+)["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
  const chapters = [];
  let cm;
  while ((cm = chRegex.exec(html)) !== null) {
    chapters.push({
      pos: cm.index,
      anchor: cm[1],
      chapterNum: parseInt(cm[2], 10),
      title: cm[3].replace(/\s+/g, ' ').trim()
    });
  }

  // Match hadiths: <a name="(\d+_\d+)">\s*Book\s+1,\s*Number\s+(\d+):
  const hRegex = /Book\s+1,\s*Number\s+(\d+):/gi;
  const hadiths = [];
  let hm;
  while ((hm = hRegex.exec(html)) !== null) {
    hadiths.push({
      pos: hm.index,
      hadithNum: parseInt(hm[1], 10)
    });
  }

  return { chapters, hadiths };
}

const f1 = parseFile('scratch/iium_muslim_1.html');
const f2 = parseFile('scratch/iium_muslim_1a.html');

console.log('Part 1 chapters:', f1.chapters.length, 'hadiths:', f1.hadiths.length);
console.log('Part 2 chapters:', f2.chapters.length, 'hadiths:', f2.hadiths.length);
console.log('Total chapters:', f1.chapters.length + f2.chapters.length);
console.log('Total hadiths:', f1.hadiths.length + f2.hadiths.length);
console.log('Part 2 last hadith:', f2.hadiths[f2.hadiths.length - 1]);
