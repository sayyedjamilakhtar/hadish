import fs from 'fs';

console.log('=== VERIFYING BOOK 5 DATA INTEGRITY ===');

const b5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

let errors = [];

// 1. Basic counts
if (b5.bookNum !== 5) errors.push(`Expected bookNum 5, got ${b5.bookNum}`);
if (!b5.chapters || b5.chapters.length !== 52) errors.push(`Expected 52 chapters, got ${b5.chapters?.length}`);
if (!b5.hadiths || b5.hadiths.length !== 402) errors.push(`Expected 402 hadiths, got ${b5.hadiths?.length}`);

// 2. Index.json alignment
const b5Idx = idx.find(b => b.num === 5);
if (!b5Idx) errors.push('Book 5 not found in index.json');
else {
  if (b5Idx.chapterCount !== 52) errors.push(`index.json chapterCount: expected 52, got ${b5Idx.chapterCount}`);
  if (b5Idx.hadithCount !== 402) errors.push(`index.json hadithCount: expected 402, got ${b5Idx.hadithCount}`);
  if (b5Idx.startHadith !== 1161) errors.push(`index.json startHadith: expected 1161, got ${b5Idx.startHadith}`);
  if (b5Idx.endHadith !== 1562) errors.push(`index.json endHadith: expected 1562, got ${b5Idx.endHadith}`);
}

// 3. Hadiths check
const hinglishTexts = new Set();
const summaries = new Set();

b5.hadiths.forEach((h, i) => {
  const expectedId = i + 1;
  const expectedGlobal = 1160 + expectedId;

  if (h.id !== expectedId) errors.push(`Hadith[${i}]: expected id ${expectedId}, got ${h.id}`);
  if (h.globalNum !== expectedGlobal) errors.push(`Hadith[${i}]: expected globalNum ${expectedGlobal}, got ${h.globalNum}`);
  if (!h.arabicText || h.arabicText.trim().length === 0) errors.push(`Hadith[${expectedId}]: missing arabicText`);
  if (!h.englishText || h.englishText.trim().length === 0) errors.push(`Hadith[${expectedId}]: missing englishText`);
  if (!h.hinglishText || h.hinglishText.trim().length === 0) errors.push(`Hadith[${expectedId}]: missing hinglishText`);
  if (!h.summaryMessage || h.summaryMessage.trim().length === 0) errors.push(`Hadith[${expectedId}]: missing summaryMessage`);
  if (!h.summaryMessageEnglish || h.summaryMessageEnglish.trim().length === 0) errors.push(`Hadith[${expectedId}]: missing summaryMessageEnglish`);

  // Duplication check
  if (hinglishTexts.has(h.hinglishText)) {
    errors.push(`Hadith[${expectedId}]: Duplicate hinglishText detected!`);
  }
  hinglishTexts.add(h.hinglishText);

  if (summaries.has(h.summaryMessage)) {
    errors.push(`Hadith[${expectedId}]: Duplicate summaryMessage detected!`);
  }
  summaries.add(h.summaryMessage);

  // HTML bullets check
  if (!h.hinglishText.includes('<ul>') || !h.hinglishText.includes('<li><strong>')) {
    errors.push(`Hadith[${expectedId}]: hinglishText missing structured HTML bullet format`);
  }

  // Nastaliq check in Hinglish prose (allow honorifics like (ﷺ), (رضي الله عنه), (عليه السلام))
  const cleanHinglish = h.hinglishText
    .replace(/\(ﷺ\)/g, '')
    .replace(/\(رضي الله عنه\)/g, '')
    .replace(/\(رضي الله عنها\)/g, '')
    .replace(/\(رضي الله عنهم\)/g, '')
    .replace(/\(رضي الله عنهما\)/g, '')
    .replace(/\(رحمة الله عليه\)/g, '')
    .replace(/\(عليه السلام\)/g, '')
    .replace(/\{[^}]+\}/g, ''); // Quranic quotes in brackets

  // Check for any remaining Urdu/Arabic alphabet characters
  const arabicRegex = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  if (arabicRegex.test(cleanHinglish)) {
    errors.push(`Hadith[${expectedId}]: Detected raw Nastaliq/Arabic characters in Hinglish text`);
  }
});

// 4. Chapter coverage check
let coveredHadiths = 0;
b5.chapters.forEach(c => {
  coveredHadiths += c.hadithNums.length;
  c.hadithNums.forEach(hid => {
    const h = b5.hadiths.find(x => x.id === hid);
    if (!h) errors.push(`Chapter ${c.num}: referenced hadith ${hid} not found in hadiths!`);
    else if (h.chapterNum !== c.num) errors.push(`Chapter ${c.num}: hadith ${hid} has chapterNum ${h.chapterNum}`);
  });
  if (!c.summaryMessage || !c.summaryMessageEnglish) {
    errors.push(`Chapter ${c.num}: missing summary message`);
  }
});

if (coveredHadiths !== 402) {
  errors.push(`Total hadiths covered by chapters: expected 402, got ${coveredHadiths}`);
}

console.log('--- Results ---');
console.log(`Total chapters: ${b5.chapters.length}`);
console.log(`Total hadiths: ${b5.hadiths.length}`);
console.log(`Unique Hinglish texts: ${hinglishTexts.size} / 402`);
console.log(`Unique Summaries: ${summaries.size} / 402`);
console.log(`Total errors found: ${errors.length}`);

if (errors.length > 0) {
  console.error('Errors:', errors.slice(0, 20));
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED PERFECTLY!');
}
