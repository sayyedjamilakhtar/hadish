// scripts/verify-muslim-book-8.mjs
import fs from 'fs';

console.log('=== Verifying Sahih Muslim Book 8 ===\n');

const b8 = JSON.parse(fs.readFileSync('data/muslim/book-8.json', 'utf8'));
const index = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

let errors = [];

// 1. Basic Book structure
if (b8.bookNum !== 8) errors.push(`Expected bookNum 8, got ${b8.bookNum}`);
if (!b8.chapters || b8.chapters.length !== 4) errors.push(`Expected 4 chapters, got ${b8.chapters?.length}`);
if (!b8.hadiths || b8.hadiths.length !== 24) errors.push(`Expected 24 hadiths, got ${b8.hadiths?.length}`);

// 2. Chapters verification
const chapterHadithsEncountered = new Set();
const nastaliqRegex = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDF9\uFDFB-\uFDFF\uFE70-\uFEFF]/;

b8.chapters.forEach((ch, idx) => {
  if (ch.num !== idx + 1) errors.push(`Chapter index ${idx} has num ${ch.num}`);
  if (!ch.title) errors.push(`Chapter ${ch.num} missing title`);
  if (!ch.arabicTitle) errors.push(`Chapter ${ch.num} missing arabicTitle`);
  if (!ch.hinglishTitle) errors.push(`Chapter ${ch.num} missing hinglishTitle`);
  if (!ch.summaryMessage) errors.push(`Chapter ${ch.num} missing summaryMessage`);
  if (!ch.summaryMessageEnglish) errors.push(`Chapter ${ch.num} missing summaryMessageEnglish`);
  if (!ch.hadithNums || ch.hadithNums.length === 0) errors.push(`Chapter ${ch.num} has empty hadithNums`);
  
  const cleanTitle = ch.hinglishTitle.replace(/\uFDFA/g, '');
  const cleanSum = ch.summaryMessage.replace(/\uFDFA/g, '');
  if (nastaliqRegex.test(cleanTitle)) errors.push(`Nastaliq found in chapter ${ch.num} hinglishTitle`);
  if (nastaliqRegex.test(cleanSum)) errors.push(`Nastaliq found in chapter ${ch.num} summaryMessage`);

  ch.hadithNums.forEach(hNum => {
    if (chapterHadithsEncountered.has(hNum)) errors.push(`Duplicate hadith ${hNum} across chapters`);
    chapterHadithsEncountered.add(hNum);
  });
});

if (chapterHadithsEncountered.size !== 24) {
  errors.push(`Chapters cover ${chapterHadithsEncountered.size} hadiths instead of 24`);
}

// 3. Hadiths verification
const hinglishSet = new Set();
const summarySet = new Set();
const summaryEngSet = new Set();

b8.hadiths.forEach((h, idx) => {
  const expectedId = idx + 1;
  const expectedGlobal = 2033 + expectedId; // 2034 to 2057

  if (h.id !== expectedId) errors.push(`Hadith index ${idx} expected id ${expectedId}, got ${h.id}`);
  if (h.globalNum !== expectedGlobal) errors.push(`Hadith ${h.id} expected globalNum ${expectedGlobal}, got ${h.globalNum}`);
  if (h.reference !== `Sahih Muslim ${expectedGlobal}`) errors.push(`Hadith ${h.id} expected reference 'Sahih Muslim ${expectedGlobal}', got '${h.reference}'`);
  if (h.inBookRef !== `Book 8, Hadith ${expectedId}`) errors.push(`Hadith ${h.id} expected inBookRef 'Book 8, Hadith ${expectedId}', got '${h.inBookRef}'`);

  if (!h.arabicText || h.arabicText.length < 10) errors.push(`Hadith ${h.id} missing/short arabicText`);
  if (!h.englishText || h.englishText.length < 10) errors.push(`Hadith ${h.id} missing/short englishText`);
  if (!h.hinglishText || h.hinglishText.length < 20) errors.push(`Hadith ${h.id} missing/short hinglishText`);
  if (!h.summaryMessage || h.summaryMessage.length < 15) errors.push(`Hadith ${h.id} missing/short summaryMessage`);
  if (!h.summaryMessageEnglish || h.summaryMessageEnglish.length < 15) errors.push(`Hadith ${h.id} missing/short summaryMessageEnglish`);

  // Uniqueness
  if (hinglishSet.has(h.hinglishText)) errors.push(`Duplicate hinglishText in Hadith ${h.id}`);
  hinglishSet.add(h.hinglishText);

  if (summarySet.has(h.summaryMessage)) errors.push(`Duplicate summaryMessage in Hadith ${h.id}`);
  summarySet.add(h.summaryMessage);

  if (summaryEngSet.has(h.summaryMessageEnglish)) errors.push(`Duplicate summaryMessageEnglish in Hadith ${h.id}`);
  summaryEngSet.add(h.summaryMessageEnglish);

  // Leaks
  if (h.englishText.includes('Teaching:')) errors.push(`Leak of 'Teaching:' in Hadith ${h.id} englishText`);
  if (h.summaryMessage.includes('Sahih Muslim Hadith')) errors.push(`Old boilerplate in Hadith ${h.id} summaryMessage`);

  // Nastaliq check
  const cleanHadithSum = h.summaryMessage.replace(/\uFDFA/g, '');
  if (nastaliqRegex.test(cleanHadithSum)) {
    errors.push(`Nastaliq script found in Hadith ${h.id} summaryMessage: ${h.summaryMessage}`);
  }
});

// 4. Index verification
const b8Idx = index.find(b => b.num === 8);
if (!b8Idx) {
  errors.push('Book 8 not found in index.json');
} else {
  if (b8Idx.startHadith !== 2034) errors.push(`index.json startHadith expected 2034, got ${b8Idx.startHadith}`);
  if (b8Idx.endHadith !== 2057) errors.push(`index.json endHadith expected 2057, got ${b8Idx.endHadith}`);
  if (b8Idx.hadithCount !== 24) errors.push(`index.json hadithCount expected 24, got ${b8Idx.hadithCount}`);
  if (b8Idx.chapterCount !== 4) errors.push(`index.json chapterCount expected 4, got ${b8Idx.chapterCount}`);
}

if (errors.length > 0) {
  console.error(`FAILED: Found ${errors.length} errors:`);
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
} else {
  console.log('SUCCESS: All checks passed!');
  console.log(`- 4 Authentic Chapters verified`);
  console.log(`- 24 Hadiths (IDs 1-24, Globals 2034-2057) verified`);
  console.log(`- 100% Unique Hinglish Translations: ${hinglishSet.size} unique`);
  console.log(`- 100% Unique Summary Messages: ${summarySet.size} unique`);
  console.log(`- 100% Unique English Summaries: ${summaryEngSet.size} unique`);
  console.log(`- Zero metadata leaks, zero Nastaliq in summaries`);
  console.log(`- index.json accurately aligned`);
}
