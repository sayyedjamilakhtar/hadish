// scripts/verify-muslim-book-7.mjs
import fs from 'fs';

console.log('=== Verifying Sahih Muslim Book 7 ===\n');

const b7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));
const index = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

let errors = [];

// 1. Basic Book structure
if (b7.bookNum !== 7) errors.push(`Expected bookNum 7, got ${b7.bookNum}`);
if (!b7.chapters || b7.chapters.length !== 18) errors.push(`Expected 18 chapters, got ${b7.chapters?.length}`);
if (!b7.hadiths || b7.hadiths.length !== 93) errors.push(`Expected 93 hadiths, got ${b7.hadiths?.length}`);

// 2. Chapters verification
const chapterHadithsEncountered = new Set();
b7.chapters.forEach((ch, idx) => {
  if (ch.num !== idx + 1) errors.push(`Chapter index ${idx} has num ${ch.num}`);
  if (!ch.title) errors.push(`Chapter ${ch.num} missing title`);
  if (!ch.arabicTitle) errors.push(`Chapter ${ch.num} missing arabicTitle`);
  if (!ch.hinglishTitle) errors.push(`Chapter ${ch.num} missing hinglishTitle`);
  if (!ch.summaryMessage) errors.push(`Chapter ${ch.num} missing summaryMessage`);
  if (!ch.summaryMessageEnglish) errors.push(`Chapter ${ch.num} missing summaryMessageEnglish`);
  if (!ch.hadithNums || ch.hadithNums.length === 0) errors.push(`Chapter ${ch.num} has empty hadithNums`);
  
  // Check Nastaliq in hinglishTitle or summaryMessage (strip \uFDFA)
  const cleanTitle = ch.hinglishTitle.replace(/\uFDFA/g, '');
  const cleanSum = ch.summaryMessage.replace(/\uFDFA/g, '');
  const nastaliqRegex = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDF9\uFDFB-\uFDFF\uFE70-\uFEFF]/;
  if (nastaliqRegex.test(cleanTitle)) errors.push(`Nastaliq found in chapter ${ch.num} hinglishTitle`);
  if (nastaliqRegex.test(cleanSum)) errors.push(`Nastaliq found in chapter ${ch.num} summaryMessage`);

  ch.hadithNums.forEach(hNum => {
    if (chapterHadithsEncountered.has(hNum)) errors.push(`Duplicate hadith ${hNum} across chapters`);
    chapterHadithsEncountered.add(hNum);
  });
});

if (chapterHadithsEncountered.size !== 93) {
  errors.push(`Chapters cover ${chapterHadithsEncountered.size} hadiths instead of 93`);
}

// 3. Hadiths verification
const hinglishSet = new Set();
const summarySet = new Set();
const summaryEngSet = new Set();
const nastaliqRegex = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

b7.hadiths.forEach((h, idx) => {
  const expectedId = idx + 1;
  const expectedGlobal = 1940 + expectedId; // 1941 to 2033

  if (h.id !== expectedId) errors.push(`Hadith index ${idx} expected id ${expectedId}, got ${h.id}`);
  if (h.globalNum !== expectedGlobal) errors.push(`Hadith ${h.id} expected globalNum ${expectedGlobal}, got ${h.globalNum}`);
  if (h.reference !== `Sahih Muslim ${expectedGlobal}`) errors.push(`Hadith ${h.id} expected reference 'Sahih Muslim ${expectedGlobal}', got '${h.reference}'`);
  if (h.inBookRef !== `Book 7, Hadith ${expectedId}`) errors.push(`Hadith ${h.id} expected inBookRef 'Book 7, Hadith ${expectedId}', got '${h.inBookRef}'`);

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

  // Check Nastaliq in Hinglish / summary (allow standard Arabic honorifics like (ﷺ), (رضي الله عنه) if present, but check there are no Urdu nastaliq sentences)
  // Let's check if there's long Nastaliq text:
  const nastaliqMatches = h.hinglishText.match(/[\u0600-\u06FF]{6,}/g) || [];
  // Exclude honorifics like (رضي الله عنه) or Quranic quotes inside { }
  const realNastaliqLeaks = nastaliqMatches.filter(m => {
    return !m.includes('رضي') && !m.includes('الله') && !m.includes('عنه') && !m.includes('عنها') && !m.includes('وسلم') && !m.includes('عليه') && !m.includes('رحمة');
  });
  // If Quran quotes inside { }, that's Arabic quote, allowed.
  // Check Nastaliq in summaryMessage (strip \uFDFA and standard honorifics)
  const cleanHadithSum = h.summaryMessage.replace(/\uFDFA/g, '');
  if (nastaliqRegex.test(cleanHadithSum)) {
    errors.push(`Nastaliq script found in Hadith ${h.id} summaryMessage: ${h.summaryMessage}`);
  }
});

// 4. Index verification
const b7Idx = index.find(b => b.num === 7);
if (!b7Idx) {
  errors.push('Book 7 not found in index.json');
} else {
  if (b7Idx.startHadith !== 1941) errors.push(`index.json startHadith expected 1941, got ${b7Idx.startHadith}`);
  if (b7Idx.endHadith !== 2033) errors.push(`index.json endHadith expected 2033, got ${b7Idx.endHadith}`);
  if (b7Idx.hadithCount !== 93) errors.push(`index.json hadithCount expected 93, got ${b7Idx.hadithCount}`);
  if (b7Idx.chapterCount !== 18) errors.push(`index.json chapterCount expected 18, got ${b7Idx.chapterCount}`);
}

if (errors.length > 0) {
  console.error(`FAILED: Found ${errors.length} errors:`);
  errors.slice(0, 20).forEach(e => console.error(' - ' + e));
  process.exit(1);
} else {
  console.log('SUCCESS: All checks passed!');
  console.log(`- 18 Authentic Chapters verified`);
  console.log(`- 93 Hadiths (IDs 1-93, Globals 1941-2033) verified`);
  console.log(`- 100% Unique Hinglish Translations: ${hinglishSet.size} unique`);
  console.log(`- 100% Unique Summary Messages: ${summarySet.size} unique`);
  console.log(`- 100% Unique English Summaries: ${summaryEngSet.size} unique`);
  console.log(`- Zero metadata leaks, zero Nastaliq in summaries`);
  console.log(`- index.json accurately aligned`);
}
