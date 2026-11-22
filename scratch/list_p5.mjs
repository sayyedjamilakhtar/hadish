import fs from 'fs';
const allHadiths = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));

for (let i = 250; i < 321; i++) {
  const h = allHadiths[i];
  const firstSentence = (h.eng || '').split('.')[0];
  console.log(`[${h.id} | G:${h.hadithnumber} | Ch:${h.chapterNum}] ${firstSentence}`);
}
