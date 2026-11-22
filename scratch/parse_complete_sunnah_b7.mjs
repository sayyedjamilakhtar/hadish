import fs from 'fs';

const html = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

// We can iterate through the document and collect chapters and hadiths in order
// Each chapter has:
// echapno, englishchapter, achapno, arabicchapter
// Each hadith has:
// hadith_reference_sticky (e.g. Sahih Muslim 846 a),
// english_hadith_full (text),
// arabic_hadith_full (text),
// In-book reference: Sunnah.com reference e.g. Book 7, Hadith 1..93

// Split the HTML into chapter blocks or traverse
const chapterRegex = /<div class=chapter>([\s\S]*?)<\/div>\s*<div class=clear><\/div>/g;
const chapters = [];

// Let's find all chapter occurrences and their positions
const chapterMatches = [];
let match;
while ((match = chapterRegex.exec(html)) !== null) {
  const content = match[1];
  const eChapNoMatch = content.match(/<div class=echapno>\((\d+)\)<\/div>/);
  const engTitleMatch = content.match(/<div class=englishchapter>(.*?)<\/div>/);
  const aChapNoMatch = content.match(/<div class=achapno>\((\d+)\)<\/div>/);
  const araTitleMatch = content.match(/<div class="arabicchapter arabic">\s*(.*?)\s*<\/div>/);

  const num = eChapNoMatch ? parseInt(eChapNoMatch[1], 10) : chapters.length + 1;
  let englishTitle = engTitleMatch ? engTitleMatch[1].replace(/^Chapter:\s*/, '').trim() : '';
  let arabicTitle = araTitleMatch ? araTitleMatch[1].replace(/‏/g, '').trim() : '';

  chapterMatches.push({
    index: match.index,
    num,
    englishTitle,
    arabicTitle
  });
}

console.log('Total chapters extracted:', chapterMatches.length);
chapterMatches.forEach(ch => {
  console.log(`Ch ${ch.num}: ${ch.englishTitle} | ${ch.arabicTitle}`);
});

// Now let's extract all hadiths with their positions
const hadithRegex = /<div class="actualHadithContainer hadith_container_muslim"[^>]*>([\s\S]*?)(?=(?:<div class="actualHadithContainer|<div class=chapter|$))/g;
const hadiths = [];

let hIdx = 0;
while ((match = hadithRegex.exec(html)) !== null) {
  hIdx++;
  const hBlock = match[1];
  const refMatch = hBlock.match(/<div class="hadith_reference_sticky">\s*(.*?)\s*<\/div>/);
  
  // English text
  const engMatch = hBlock.match(/<div class="english_hadith_full">([\s\S]*?)<\/div>/);
  // Arabic text
  const araMatch = hBlock.match(/<div class="arabic_hadith_full arabic">([\s\S]*?)<\/div>/);
  
  // Sunnah in-book ref: e.g. In-book reference : Book 7, Hadith 1
  const inBookMatch = hBlock.match(/In-book reference\s*:\s*Book\s*(\d+),\s*Hadith\s*(\d+)/i);
  const uscMatch = hBlock.match(/USC-MSA web \(English\) reference\s*:\s*Book\s*(\d+),\s*Hadith\s*(\d+)/i);

  // Find which chapter this hadith belongs to based on character position match.index
  let assignedChapter = 1;
  for (let c = chapterMatches.length - 1; c >= 0; c--) {
    if (match.index > chapterMatches[c].index) {
      assignedChapter = chapterMatches[c].num;
      break;
    }
  }

  const cleanEng = engMatch ? engMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const cleanAra = araMatch ? araMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const hadithInBookNum = inBookMatch ? parseInt(inBookMatch[2], 10) : hIdx;

  hadiths.push({
    id: hadithInBookNum,
    chapterNum: assignedChapter,
    stickyRef: refMatch ? refMatch[1].trim() : '',
    inBookRef: inBookMatch ? `Book ${inBookMatch[1]}, Hadith ${inBookMatch[2]}` : `Book 7, Hadith ${hIdx}`,
    uscRef: uscMatch ? `Book ${uscMatch[1]}, Hadith ${uscMatch[2]}` : null,
    englishText: cleanEng,
    arabicText: cleanAra
  });
}

console.log('Total hadiths extracted:', hadiths.length);
if (hadiths.length > 0) {
  console.log('First hadith:', hadiths[0]);
  console.log('Last hadith:', hadiths[hadiths.length - 1]);
}

// Group hadith numbers by chapter
const chapterHadithMap = {};
hadiths.forEach(h => {
  if (!chapterHadithMap[h.chapterNum]) chapterHadithMap[h.chapterNum] = [];
  chapterHadithMap[h.chapterNum].push(h.id);
});

chapterMatches.forEach(ch => {
  ch.hadithNums = chapterHadithMap[ch.num] || [];
  console.log(`Ch ${ch.num} (${ch.englishTitle}): Hadiths [${ch.hadithNums.join(', ')}]`);
});

fs.writeFileSync('scratch/sunnah_b7_chapters.json', JSON.stringify(chapterMatches, null, 2), 'utf8');
fs.writeFileSync('scratch/sunnah_b7_hadiths.json', JSON.stringify(hadiths, null, 2), 'utf8');
console.log('Saved scratch/sunnah_b7_chapters.json and scratch/sunnah_b7_hadiths.json');
