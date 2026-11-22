import fs from 'fs';
const allSrc = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));

const p5 = allSrc.slice(250, 321);
const dump = p5.map(h => ({
  id: h.id,
  globalNum: h.hadithnumber,
  chapterNum: h.chapterNum,
  eng: h.englishText.replace(/Teaching:\s*".*?"/gs, '').trim(),
  urd: (h.urduText || '').trim(),
  araShort: h.arabicText.slice(0, 80)
}));

fs.writeFileSync('scratch/p5_summary.json', JSON.stringify(dump, null, 2));
console.log('Dumped Part 5 summary:', dump.length, 'hadiths');
