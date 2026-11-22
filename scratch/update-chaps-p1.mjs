import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

// Refined exact ranges for first 15 chapters:
// Ch 1: 1..20
// Ch 2: 21..30
// Ch 3: 31..40 (Rainy day: 31..40)
// Ch 4: 41..51 (Mount prayer: 41..51)
// Ch 5: 52..64 (Combining in travel: 52..64)
// Ch 6: 65..74 (Combining in residence: 65..74)
// Ch 7: 75..78 (Turning right/left: 75..78)
// Ch 8: 79..80 (Right of Imam: 79..80)
// Ch 9: 81..85 (Voluntary after Iqamah: 81..85)
// Ch 10: 86..87 (Entering mosque: 86..87)
// Ch 11: 88..92 (Tahiyyat al-Masjid: 88..92)
// Ch 12: 93..97 (Mosque after journey: 93..97)
// Ch 13: 98..115 (Duha: 98..115)
// Ch 14: 116..128 (Fajr sunnah: 116..128)
// Ch 15: 129..133 (Sunan Ratibah: 129..133)

const updates = {
  3: [31, 40],
  4: [41, 51],
  5: [52, 64],
  6: [65, 74],
  7: [75, 78],
  8: [79, 80],
  9: [81, 85],
  10: [86, 87],
  11: [88, 92],
  12: [93, 97],
  13: [98, 115],
  14: [116, 128],
  15: [129, 133]
};

for (const [chNum, [start, end]] of Object.entries(updates)) {
  const c = chaps.find(x => x.num === Number(chNum));
  if (c) {
    c.range = [start, end];
    const nums = [];
    for (let i = start; i <= end; i++) nums.push(i);
    c.hadithNums = nums;
  }
}

fs.writeFileSync('scratch/book6_57_chapters.json', JSON.stringify(chaps, null, 2), 'utf8');

// Also update b6_all_src.json
const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const map = {};
for (const c of chaps) {
  for (const hid of c.hadithNums) {
    map[hid] = c.num;
  }
}
for (const h of src) {
  h.chapterNum = map[h.id] || h.chapterNum;
}
fs.writeFileSync('scratch/b6_all_src.json', JSON.stringify(src, null, 2), 'utf8');
console.log('Updated chapter mapping for Chapters 1 to 15 successfully!');
