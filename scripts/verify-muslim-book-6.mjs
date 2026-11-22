import fs from 'fs';

const b6 = JSON.parse(fs.readFileSync('data/muslim/book-6.json', 'utf8'));
const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

console.log('=== VERIFYING SAHIH MUSLIM BOOK 6 ===');

let errors = [];

// 1. Structure
if (b6.bookNum !== 6) errors.push(`Expected bookNum 6, got ${b6.bookNum}`);
if (!b6.title) errors.push('Missing title');
if (!b6.arabicTitle) errors.push('Missing arabicTitle');
if (!b6.hinglishTitle) errors.push('Missing hinglishTitle');
if (!Array.isArray(b6.chapters)) errors.push('Chapters is not an array');
if (!Array.isArray(b6.hadiths)) errors.push('Hadiths is not an array');

// 2. Counts
if (b6.chapters.length !== 57) errors.push(`Expected 57 chapters, got ${b6.chapters.length}`);
if (b6.hadiths.length !== 378) errors.push(`Expected 378 hadiths, got ${b6.hadiths.length}`);

// 3. Hadiths validation
const seenIds = new Set();
const seenGlobal = new Set();
const seenHinglish = new Set();
const seenSummaries = new Set();
const seenEngSummaries = new Set();

b6.hadiths.forEach((h, idx) => {
  const expectedId = idx + 1;
  const expectedGlobal = 1562 + expectedId;

  if (h.id !== expectedId) errors.push(`Hadith at idx ${idx} has id ${h.id}, expected ${expectedId}`);
  if (h.globalNum !== expectedGlobal) errors.push(`Hadith ${h.id} has globalNum ${h.globalNum}, expected ${expectedGlobal}`);
  if (seenIds.has(h.id)) errors.push(`Duplicate ID: ${h.id}`);
  if (seenGlobal.has(h.globalNum)) errors.push(`Duplicate globalNum: ${h.globalNum}`);

  seenIds.add(h.id);
  seenGlobal.add(h.globalNum);

  if (!h.arabicText || h.arabicText.trim().length === 0) errors.push(`Hadith ${h.id} missing arabicText`);
  if (!h.englishText || h.englishText.trim().length === 0) errors.push(`Hadith ${h.id} missing englishText`);
  if (!h.hinglishText || h.hinglishText.trim().length === 0) errors.push(`Hadith ${h.id} missing hinglishText`);
  if (!h.summaryMessage || h.summaryMessage.trim().length === 0) errors.push(`Hadith ${h.id} missing summaryMessage`);
  if (!h.summaryMessageEnglish || h.summaryMessageEnglish.trim().length === 0) errors.push(`Hadith ${h.id} missing summaryMessageEnglish`);

  // Uniqueness
  if (seenHinglish.has(h.hinglishText)) errors.push(`Hadith ${h.id} duplicate hinglishText!`);
  seenHinglish.add(h.hinglishText);

  if (seenSummaries.has(h.summaryMessage)) errors.push(`Hadith ${h.id} duplicate summaryMessage!`);
  seenSummaries.add(h.summaryMessage);

  if (seenEngSummaries.has(h.summaryMessageEnglish)) errors.push(`Hadith ${h.id} duplicate summaryMessageEnglish!`);
  seenEngSummaries.add(h.summaryMessageEnglish);

  // Check for typos in honorifics like (رضI الله عنه)
  if (h.hinglishText.includes('رضI') || h.summaryMessage.includes('رضI')) {
    errors.push(`Hadith ${h.id} has honorific typo (رضI الله عنه)`);
  }

  // Check for unwanted metadata leaks in english
  if (h.englishText.includes('Teaching:') || h.englishText.includes('Grade:')) {
    errors.push(`Hadith ${h.id} has metadata leak in englishText`);
  }
});

// 4. Chapters validation
b6.chapters.forEach((c, idx) => {
  const expectedNum = idx + 1;
  if (c.num !== expectedNum) errors.push(`Chapter at idx ${idx} has num ${c.num}, expected ${expectedNum}`);
  if (!c.title) errors.push(`Chapter ${c.num} missing title`);
  if (!c.arabicTitle) errors.push(`Chapter ${c.num} missing arabicTitle`);
  if (!c.hinglishTitle) errors.push(`Chapter ${c.num} missing hinglishTitle`);
  if (!c.summaryMessage) errors.push(`Chapter ${c.num} missing summaryMessage`);
  if (!c.summaryMessageEnglish) errors.push(`Chapter ${c.num} missing summaryMessageEnglish`);
  if (!Array.isArray(c.hadithNums) || c.hadithNums.length === 0) errors.push(`Chapter ${c.num} has empty hadithNums`);
});

// 5. Index.json validation
const b6Idx = idx.find(b => b.num === 6);
if (!b6Idx) {
  errors.push('Book 6 not found in data/muslim/index.json');
} else {
  if (b6Idx.chapterCount !== 57) errors.push(`index.json chapterCount is ${b6Idx.chapterCount}, expected 57`);
  if (b6Idx.hadithCount !== 378) errors.push(`index.json hadithCount is ${b6Idx.hadithCount}, expected 378`);
  if (b6Idx.startHadith !== 1563) errors.push(`index.json startHadith is ${b6Idx.startHadith}, expected 1563`);
  if (b6Idx.endHadith !== 1940) errors.push(`index.json endHadith is ${b6Idx.endHadith}, expected 1940`);
}

if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} errors:`);
  errors.slice(0, 20).forEach(e => console.error(' -', e));
  process.exit(1);
} else {
  console.log('✅ ALL CHECKS PASSED!');
  console.log(`- Total Chapters: ${b6.chapters.length}/57`);
  console.log(`- Total Hadiths: ${b6.hadiths.length}/378`);
  console.log(`- Global Numbers: ${b6.hadiths[0].globalNum} to ${b6.hadiths[377].globalNum} (1563 to 1940)`);
  console.log(`- Unique Hinglish texts: ${seenHinglish.size}/378`);
  console.log(`- Unique Summaries: ${seenSummaries.size}/378`);
  console.log(`- Index.json updated correctly: startHadith=1563, endHadith=1940, hadithCount=378, chapterCount=57`);
}
