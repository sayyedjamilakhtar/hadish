import fs from 'fs';
const allSrc = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));

const p4 = allSrc.slice(180, 250);
const dump = p4.map(h => ({
  id: h.id,
  globalNum: h.hadithnumber,
  chapterNum: h.chapterNum,
  eng: h.englishText.replace(/Teaching:\s*".*?"/gs, '').trim(),
  urd: (h.urduText || '').trim(),
  araShort: h.arabicText.slice(0, 80)
}));

fs.writeFileSync('scratch/p4_summary.json', JSON.stringify(dump, null, 2));
console.log('Dumped Part 4 summary:', dump.length, 'hadiths');
