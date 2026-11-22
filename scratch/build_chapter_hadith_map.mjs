import fs from 'fs';

// 1. Load cheesewithsauce
const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));

function getUscNum(refStr) {
  const m = refStr.match(/USC-MSA web \(English\) reference\s*:\s*Book\s+\d+,\s*Hadith\s+(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
}

// 2. Load 92 chapters
const rawChapters = JSON.parse(fs.readFileSync('scratch/all_92_chapters.json', 'utf8'));

// 3. Parse IIUM files to get exact USC ranges for each chapter
function parseUscHadiths(filename) {
  const html = fs.readFileSync(filename, 'utf8');
  const chRegex = /<a\s+name=["']?([^"'>]+)["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
  const list = [];
  let cm;
  while ((cm = chRegex.exec(html)) !== null) {
    list.push({
      pos: cm.index,
      num: parseInt(cm[2], 10),
      usc: []
    });
  }

  const hRegex = /Book\s+1,\s*Number\s+(\d+):/gi;
  let hm;
  while ((hm = hRegex.exec(html)) !== null) {
    const hPos = hm.index;
    const hNum = parseInt(hm[1], 10);
    let assigned = list[0];
    for (let i = 0; i < list.length; i++) {
      if (list[i].pos <= hPos) {
        assigned = list[i];
      } else {
        break;
      }
    }
    assigned.usc.push(hNum);
  }
  return list;
}

const u1 = parseUscHadiths('scratch/iium_muslim_1.html');
const u2 = parseUscHadiths('scratch/iium_muslim_1a.html');
const uAll = [...u1, ...u2];

// Build chapter hadith IDs
const chapterMap = rawChapters.map(rc => {
  const uObj = uAll.find(x => x.num === rc.num);
  const uscSet = new Set(uObj ? uObj.usc : []);
  
  // Find all cw items whose usc is in this chapter
  const hadithIds = cw.filter(item => {
    const usc = getUscNum(item.reference);
    return usc !== null && uscSet.has(usc);
  }).map(item => item.id);

  return {
    num: rc.num,
    title: rc.title === '...' ? 'The Hadith of Jibreel: Islam, Iman, Ihsan and Destiny' : rc.title,
    hadithNums: hadithIds
  };
});

// Check if any hadiths are unassigned
const assignedSet = new Set();
chapterMap.forEach(c => c.hadithNums.forEach(id => assignedSet.add(id)));
const unassigned = [];
for (let id = 1; id <= 439; id++) {
  if (!assignedSet.has(id)) unassigned.push(id);
}

console.log('Unassigned hadith IDs count:', unassigned.length, unassigned);
console.log('Chapters summary (first 10):');
chapterMap.slice(0, 10).forEach(c => console.log(`Chapter ${c.num}: ${c.hadithNums.length} hadiths (${c.hadithNums.join(', ')}) - ${c.title.slice(0, 50)}`));

fs.writeFileSync('scratch/chapter_hadith_map.json', JSON.stringify(chapterMap, null, 2), 'utf8');
console.log('Saved scratch/chapter_hadith_map.json');
