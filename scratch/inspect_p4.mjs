import fs from 'fs';
const allSrc = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));
const chapters = JSON.parse(fs.readFileSync('scratch/book4_43_chapters.json', 'utf8'));

console.log('Total hadiths:', allSrc.length);

function inspectRange(startIdx, endIdx, label) {
  const slice = allSrc.slice(startIdx, endIdx);
  console.log(`\n=== ${label} (Count: ${slice.length}) ===`);
  console.log(`ID range: ${slice[0].id} to ${slice[slice.length-1].id}`);
  console.log(`Global range: ${slice[0].hadithnumber} to ${slice[slice.length-1].hadithnumber}`);

  const chSet = [...new Set(slice.map(h => h.chapterNum))];
  console.log('Chapters:', chSet);
  for (const c of chSet) {
    const ch = chapters.find(x => x.num === c);
    const count = slice.filter(h => h.chapterNum === c).length;
    console.log(`  Ch ${c}: ${ch?.title} (count: ${count})`);
  }
}

inspectRange(180, 250, 'Part 4 (Hadiths 181 to 250)');
inspectRange(250, 321, 'Part 5 (Hadiths 251 to 321)');
