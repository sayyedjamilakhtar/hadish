import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const sec4 = JSON.parse(fs.readFileSync('scratch/eng_sec4.json', 'utf8'));

// Parse chapters 1 to 43
const chRegex = /<center><FONT COLOR=#089394 SIZE="4">\s*<a name="([^"]+)">Chapter\s*(\d+|I)\s*:\s*([^<]+)<\/a>\s*<\/center><\/FONT>/gi;

let m;
const rawChapters = [];
while ((m = chRegex.exec(html)) !== null) {
  rawChapters.push({
    anchor: m[1],
    numStr: m[2],
    title: m[3].replace(/\s+/g, ' ').trim(),
    pos: m.index
  });
}

const ch1to43 = rawChapters.slice(0, 43);
const ch44Pos = rawChapters[43].pos;

// For each chapter, get slice
const chapterSlices = [];
for (let i = 0; i < ch1to43.length; i++) {
  const currentCh = ch1to43[i];
  const nextPos = (i + 1 < ch1to43.length) ? ch1to43[i + 1].pos : ch44Pos;
  const slice = html.slice(currentCh.pos, nextPos).toLowerCase();
  chapterSlices.push({
    num: i + 1,
    title: currentCh.title,
    slice
  });
}

// For each hadith in sec4, find which chapter slice contains its key phrases
const hadithToChapter = [];
let unassigned = 0;

for (let i = 0; i < sec4.hadiths.length; i++) {
  const h = sec4.hadiths[i];
  const hId = i + 1;
  const hNum = h.hadithnumber;
  
  // Clean hadith text words
  const words = h.text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 5);
  // Pick 3 test phrases of 3 words
  let bestCh = -1;
  let bestScore = 0;
  
  for (const ch of chapterSlices) {
    let score = 0;
    for (let w = 0; w < Math.min(words.length, 15); w++) {
      if (ch.slice.includes(words[w])) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestCh = ch.num;
    }
  }

  hadithToChapter.push({
    id: hId,
    hadithnumber: hNum,
    chapterNum: bestCh,
    score: bestScore
  });

  if (bestScore < 3) {
    console.log(`Low confidence for Hadith ${hId} (${hNum}): score ${bestScore}, assigned Ch ${bestCh}`);
    unassigned++;
  }
}

console.log(`Total hadiths: ${hadithToChapter.length}, unassigned/low: ${unassigned}`);

// Group by chapter and check monotonicity
const chapterHadiths = {};
for (let c = 1; c <= 43; c++) chapterHadiths[c] = [];
hadithToChapter.forEach(h => {
  chapterHadiths[h.chapterNum].push(h.id);
});

for (let c = 1; c <= 43; c++) {
  const ids = chapterHadiths[c];
  console.log(`Ch ${c}: [${ids[0] || 'none'} - ${ids[ids.length - 1] || 'none'}] (${ids.length} hadiths) - ${chapterSlices[c - 1].title.slice(0, 45)}`);
}
