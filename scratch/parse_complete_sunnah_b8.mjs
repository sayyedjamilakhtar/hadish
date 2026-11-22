import fs from 'fs';

const html = fs.readFileSync('scratch/sunnah_muslim_8.html', 'utf8');

// Extract all chapters: English and Arabic titles
const chapterRegex = /<div class=chapter>([\s\S]*?)<div class=clear><\/div>\s*<\/div>/g;
const chapters = [];

const engTitles = [...html.matchAll(/<div class=englishchapter>([\s\S]*?)<\/div>/g)].map(m => m[1].replace(/^Chapter:\s*/i, '').trim());
const araTitles = [...html.matchAll(/<div class="arabicchapter arabic">([\s\S]*?)<\/div>/g)].map(m => m[1].replace(/‏/g, '').trim());

console.log('Chapters found:');
for (let i = 0; i < engTitles.length; i++) {
  console.log(`Ch ${i + 1}: ${engTitles[i]} | Arabic: ${araTitles[i]}`);
}

// Extract hadiths and map to chapters
const hadithRegex = /<div class="actualHadithContainer hadith_container_muslim"[^>]*>([\s\S]*?)(?=(?:<div class="actualHadithContainer|<div class=chapter|$))/g;
const hadiths = [];

let match;
const chapterMatches = [...html.matchAll(/<div class=englishchapter>([\s\S]*?)<\/div>/g)];

// Get positions of chapters
const chPositions = [];
const chMatchesAll = html.matchAll(/<div class=chapter>/g);
for (const cm of chMatchesAll) {
  chPositions.push(cm.index);
}

let hIdx = 0;
while ((match = hadithRegex.exec(html)) !== null) {
  hIdx++;
  const hBlock = match[1];
  const refMatch = hBlock.match(/<div class="hadith_reference_sticky">\s*(.*?)\s*<\/div>/);
  const engMatch = hBlock.match(/<div class="english_hadith_full">([\s\S]*?)<\/div>/);
  const araMatch = hBlock.match(/<div class="arabic_hadith_full arabic">([\s\S]*?)<\/div>/);
  const inBookMatch = hBlock.match(/In-book reference\s*:\s*Book\s*(\d+),\s*Hadith\s*(\d+)/i);

  let assignedChapter = 1;
  for (let c = chPositions.length - 1; c >= 0; c--) {
    if (match.index > chPositions[c]) {
      assignedChapter = c + 1;
      break;
    }
  }

  const cleanEng = engMatch ? engMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const cleanAra = araMatch ? araMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const hadithInBookNum = inBookMatch ? parseInt(inBookMatch[2], 10) : hIdx;

  hadiths.push({
    id: hadithInBookNum,
    chapterNum: assignedChapter,
    stickyRef: refMatch ? refMatch[1].trim() : `Sahih Muslim 884`,
    inBookRef: `Book 8, Hadith ${hadithInBookNum}`,
    englishText: cleanEng,
    arabicText: cleanAra
  });
}

console.log('Total hadiths parsed:', hadiths.length);
hadiths.forEach(h => {
  console.log(`Hadith ${h.id} (Ch ${h.chapterNum}) [${h.stickyRef}]: ${h.englishText.substring(0, 80)}...`);
});

// Group hadiths by chapter
const chapMap = {};
hadiths.forEach(h => {
  if (!chapMap[h.chapterNum]) chapMap[h.chapterNum] = [];
  chapMap[h.chapterNum].push(h.id);
});

console.log('\nChapter hadiths grouping:');
for (let c = 1; c <= engTitles.length; c++) {
  console.log(`Chapter ${c} (${engTitles[c-1]}): [${chapMap[c]?.join(', ')}]`);
}

fs.writeFileSync('scratch/sunnah_b8_hadiths.json', JSON.stringify(hadiths, null, 2), 'utf8');
fs.writeFileSync('scratch/sunnah_b8_chapters.json', JSON.stringify(engTitles.map((t, idx) => ({
  num: idx + 1,
  title: t,
  arabicTitle: araTitles[idx],
  hadithNums: chapMap[idx + 1] || []
})), null, 2), 'utf8');
