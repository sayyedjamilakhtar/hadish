import fs from 'fs';

const engSec = JSON.parse(fs.readFileSync('scratch/eng_sec4.json', 'utf8'));
const araSec = JSON.parse(fs.readFileSync('scratch/ara_sec4.json', 'utf8'));
const urdData = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

// Build lookup for urd by hadithnumber
const urdMap = {};
for (const h of urdData.hadiths) {
  urdMap[h.hadithnumber] = h.text;
}

// Chapter ranges
const ranges = [
  [1, 5], [6, 6], [7, 10], [11, 11], [12, 15], [16, 22], [23, 28], [29, 35],
  [36, 47], [48, 50], [51, 54], [55, 56], [57, 57], [58, 67], [68, 73], [74, 81],
  [82, 96], [97, 109], [110, 114], [115, 117], [118, 121], [122, 126], [127, 128], [129, 132],
  [133, 147], [148, 148], [149, 161], [162, 164], [165, 166], [167, 172], [173, 182], [183, 197],
  [198, 204], [205, 217], [218, 222], [223, 243], [244, 253], [254, 255], [256, 262], [263, 270],
  [271, 271], [272, 308], [309, 321]
];

const hadithToChapter = {};
for (let c = 0; c < ranges.length; c++) {
  const [s, e] = ranges[c];
  for (let id = s; id <= e; id++) {
    hadithToChapter[id] = c + 1;
  }
}

const allHadiths = [];
for (let i = 0; i < engSec.hadiths.length; i++) {
  const eng = engSec.hadiths[i];
  const ara = araSec.hadiths[i];
  const hId = i + 1;
  const hNum = eng.hadithnumber;
  
  allHadiths.push({
    id: hId,
    hadithnumber: hNum,
    chapterNum: hadithToChapter[hId],
    eng: eng.text,
    ara: ara ? ara.text : '',
    urd: urdMap[hNum] || ''
  });
}

fs.writeFileSync('scratch/b4_all_src.json', JSON.stringify(allHadiths, null, 2), 'utf8');
console.log('Saved scratch/b4_all_src.json with count:', allHadiths.length);
console.log('Sample hadith 1:', allHadiths[0].id, allHadiths[0].hadithnumber, allHadiths[0].chapterNum);
console.log('Sample hadith 321:', allHadiths[320].id, allHadiths[320].hadithnumber, allHadiths[320].chapterNum);
