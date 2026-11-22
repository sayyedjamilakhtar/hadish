import fs from 'fs';

const sunnahHadiths = JSON.parse(fs.readFileSync('scratch/sunnah_b7_hadiths.json', 'utf8'));
const engSec = JSON.parse(fs.readFileSync('scratch/eng_sec7.json', 'utf8'));
const araSec = JSON.parse(fs.readFileSync('scratch/ara_sec7.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));
const existingB7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));

console.log('Sunnah hadiths count:', sunnahHadiths.length);
console.log('Eng sec count:', engSec.hadiths.length);
console.log('Ara sec count:', araSec.hadiths.length);

// Book 6 ended at globalNum 1940.
// So Book 7 starts at 1941 to 2033 (93 hadiths).
const aligned = [];

for (let i = 0; i < 93; i++) {
  const id = i + 1;
  const globalNum = 1940 + id; // 1941 to 2033
  const sH = sunnahHadiths[i];
  const eH = engSec.hadiths[i];
  const aH = araSec.hadiths[i];
  const exH = existingB7.hadiths ? existingB7.hadiths.find(h => h.id === id) : null;

  // Let's find Urdu text: check hadithnumber around 1950..2045 or globalNum
  // Let's check eH.hadithnumber vs urd hadiths
  let urdMatch = urd.hadiths.find(h => h.hadithnumber === eH?.hadithnumber);
  if (!urdMatch) {
    urdMatch = urd.hadiths.find(h => h.hadithnumber === globalNum);
  }

  // Use Sunnah.com English text, or if empty fallback to eH.text or exH
  let engText = (sH && sH.englishText && sH.englishText.length > 20) 
    ? sH.englishText 
    : (eH?.text || exH?.englishText || '');
  
  // Clean English text: remove extra HTML or tags
  engText = engText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  // Arabic text
  let araText = (sH && sH.arabicText && sH.arabicText.length > 20) 
    ? sH.arabicText 
    : (aH?.text || exH?.arabicText || '');
  araText = araText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  aligned.push({
    id,
    globalNum,
    chapterNum: sH ? sH.chapterNum : 1,
    stickyRef: sH ? sH.stickyRef : `Sahih Muslim ${globalNum}`,
    inBookRef: `Book 7, Hadith ${id}`,
    apiHadithNumber: eH?.hadithnumber,
    englishText: engText,
    arabicText: araText,
    rawUrdu: urdMatch?.text || ''
  });
}

console.log('Aligned count:', aligned.length);
console.log('First aligned hadith:', {
  id: aligned[0].id,
  globalNum: aligned[0].globalNum,
  chapterNum: aligned[0].chapterNum,
  stickyRef: aligned[0].stickyRef,
  engSnippet: aligned[0].englishText.substring(0, 100),
  araSnippet: aligned[0].arabicText.substring(0, 100),
  hasUrdu: !!aligned[0].rawUrdu
});

console.log('Last aligned hadith:', {
  id: aligned[92].id,
  globalNum: aligned[92].globalNum,
  chapterNum: aligned[92].chapterNum,
  stickyRef: aligned[92].stickyRef,
  engSnippet: aligned[92].englishText.substring(0, 100),
  araSnippet: aligned[92].arabicText.substring(0, 100),
  hasUrdu: !!aligned[92].rawUrdu
});

// Check how many have english text, arabic text, raw urdu
const missingEng = aligned.filter(h => !h.englishText || h.englishText.length < 10);
const missingAra = aligned.filter(h => !h.arabicText || h.arabicText.length < 10);
console.log('Missing eng:', missingEng.length);
console.log('Missing ara:', missingAra.length);

fs.writeFileSync('scratch/b7_all_src.json', JSON.stringify(aligned, null, 2), 'utf8');
console.log('Saved scratch/b7_all_src.json successfully!');
