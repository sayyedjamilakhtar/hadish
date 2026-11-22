import fs from 'fs';

// 1. Load Cheesewithsauce to get mapping of id -> uscMsa
const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));

function getUscNum(refStr) {
  const m = refStr.match(/USC-MSA web \(English\) reference\s*:\s*Book\s+\d+,\s*Hadith\s+(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
}

const idToUsc = new Map();
cw.forEach(item => {
  idToUsc.set(item.id, getUscNum(item.reference));
});

// 2. Parse IIUM 92 chapters
function extractChapters(filename, partOffset = 0) {
  const html = fs.readFileSync(filename, 'utf8');
  const chRegex = /<a\s+name=["']?([^"'>]+)["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
  const chapters = [];
  let cm;
  while ((cm = chRegex.exec(html)) !== null) {
    chapters.push({
      pos: cm.index,
      num: parseInt(cm[2], 10),
      title: cm[3].replace(/\s+/g, ' ').trim(),
      uscHadiths: []
    });
  }

  const hRegex = /Book\s+1,\s*Number\s+(\d+):/gi;
  let hm;
  while ((hm = hRegex.exec(html)) !== null) {
    const hPos = hm.index;
    const hNum = parseInt(hm[1], 10);
    let assigned = chapters[0];
    for (let i = 0; i < chapters.length; i++) {
      if (chapters[i].pos <= hPos) {
        assigned = chapters[i];
      } else {
        break;
      }
    }
    assigned.uscHadiths.push(hNum);
  }
  return chapters;
}

const p1 = extractChapters('scratch/iium_muslim_1.html');
const p2 = extractChapters('scratch/iium_muslim_1a.html');
const allChapters = [...p1, ...p2];

console.log('Total chapters extracted:', allChapters.length);

// Map each of the 439 hadiths to a chapter
const hadithToChapter = new Map();
cw.forEach(item => {
  const usc = idToUsc.get(item.id);
  // find chapter that includes this usc
  let found = allChapters.find(ch => ch.uscHadiths.includes(usc));
  if (!found) {
    // If exact not found, find nearest chapter preceding it
    for (let i = allChapters.length - 1; i >= 0; i--) {
      if (allChapters[i].uscHadiths.length > 0 && allChapters[i].uscHadiths[0] <= usc) {
        found = allChapters[i];
        break;
      }
    }
  }
  hadithToChapter.set(item.id, found ? found.num : 1);
});

console.log('Sample hadith chapter mapping:');
[1, 7, 8, 10, 20, 50, 100, 200, 300, 400, 439].forEach(id => {
  console.log('Hadith ID:', id, '--> Chapter:', hadithToChapter.get(id));
});
