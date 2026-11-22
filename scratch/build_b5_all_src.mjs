import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
const engSec5 = JSON.parse(fs.readFileSync('scratch/eng_sec5.json', 'utf8'));
const araSec5 = JSON.parse(fs.readFileSync('scratch/ara_sec5.json', 'utf8'));
const urdRaw = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));
const rawChapters = JSON.parse(fs.readFileSync('scratch/b5_raw_chapters.json', 'utf8'));

const urdMap = new Map(urdRaw.hadiths.map(h => [h.hadithnumber, h.text]));
const engMap = new Map(engSec5.hadiths.map(h => [h.hadithnumber, h.text]));
const araMap = new Map(araSec5.hadiths.map(h => [h.hadithnumber, h.text]));

const hadithToChapMap = {};
for (const c of rawChapters) {
  for (const hNum of c.hadithNums) {
    hadithToChapMap[hNum] = c.num;
  }
}

function cleanEngText(text) {
  if (!text) return '';
  return text
    .replace(/Teaching:\s*"/gs, '')
    .replace(/"(?=\s*(?:Teaching:|<p>|$))/gs, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const allSrc = [];
for (let id = 1; id <= 402; id++) {
  const cur = currentB5.hadiths[id - 1];
  const globalNum = 1160 + id; // 1161 to 1562
  const chapNum = hadithToChapMap[id] || 1;

  let engText = engMap.get(globalNum);
  if (!engText) {
    engText = cleanEngText(cur.englishText);
  }

  let araText = araMap.get(globalNum);
  if (!araText) {
    araText = (cur.arabicText || '').trim();
  }

  let urdText = (urdMap.get(globalNum) || '').trim();

  allSrc.push({
    id: id,
    hadithnumber: globalNum,
    chapterNum: chapNum,
    eng: engText,
    ara: araText,
    urd: urdText
  });
}

console.log('Total records in b5_all_src:', allSrc.length);
console.log('Sample record 1 eng:', allSrc[0].eng);
console.log('Sample record 60 eng (from fallback):', allSrc[59].eng);

fs.writeFileSync('scratch/b5_all_src.json', JSON.stringify(allSrc, null, 2), 'utf8');
console.log('Saved scratch/b5_all_src.json');
