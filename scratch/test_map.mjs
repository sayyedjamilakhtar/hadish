import fs from 'fs';

function extractChapterMap(filename, offsetChapter = 0) {
  const html = fs.readFileSync(filename, 'utf8');
  const chRegex = /<a\s+name=["']?([^"'>]+)["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
  const chapters = [];
  let cm;
  while ((cm = chRegex.exec(html)) !== null) {
    chapters.push({
      pos: cm.index,
      num: parseInt(cm[2], 10),
      title: cm[3].replace(/\s+/g, ' ').trim(),
      hadiths: []
    });
  }

  const hRegex = /Book\s+1,\s*Number\s+(\d+):/gi;
  let hm;
  while ((hm = hRegex.exec(html)) !== null) {
    const hPos = hm.index;
    const hNum = parseInt(hm[1], 10);
    // Find chapter where pos < hPos and next chapter pos > hPos
    let assignedChapter = chapters[0];
    for (let i = 0; i < chapters.length; i++) {
      if (chapters[i].pos <= hPos) {
        assignedChapter = chapters[i];
      } else {
        break;
      }
    }
    assignedChapter.hadiths.push(hNum);
  }

  return chapters;
}

const p1 = extractChapterMap('scratch/iium_muslim_1.html');
const p2 = extractChapterMap('scratch/iium_muslim_1a.html');

console.log('Chapter 1 hadiths:', p1[0].hadiths);
console.log('Chapter 2 hadiths:', p1[1].hadiths);
console.log('Chapter 3 hadiths:', p1[2].hadiths);
console.log('Chapter 50 hadiths:', p1[49].hadiths);
console.log('Chapter 51 hadiths:', p2[0].hadiths);
console.log('Chapter 92 hadiths:', p2[p2.length - 1].hadiths);
