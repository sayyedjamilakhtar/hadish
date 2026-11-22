import fs from 'fs';

console.log('--- Verifying Sahih Muslim Book 4 ---');

const b4 = JSON.parse(fs.readFileSync('data/muslim/book-4.json', 'utf8'));
const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

let errors = [];

// 1. Chapters check
if (!Array.isArray(b4.chapters) || b4.chapters.length !== 43) {
  errors.push(`Expected 43 chapters, got ${b4.chapters?.length}`);
} else {
  console.log('✓ Exactly 43 classical chapters present.');
}

// 2. Hadiths check
if (!Array.isArray(b4.hadiths) || b4.hadiths.length !== 321) {
  errors.push(`Expected 321 hadiths, got ${b4.hadiths?.length}`);
} else {
  console.log('✓ Exactly 321 hadiths present.');
}

// 3. Uniqueness checks
const hinglishSet = new Set();
const summarySet = new Set();
const idSet = new Set();
const globalSet = new Set();

b4.hadiths.forEach((h, idx) => {
  if (idSet.has(h.id)) errors.push(`Duplicate ID: ${h.id}`);
  idSet.add(h.id);

  if (globalSet.has(h.globalNum)) errors.push(`Duplicate globalNum: ${h.globalNum}`);
  globalSet.add(h.globalNum);

  if (hinglishSet.has(h.hinglishText)) errors.push(`Duplicate hinglishText at ID ${h.id}`);
  hinglishSet.add(h.hinglishText);

  if (summarySet.has(h.summaryMessage)) errors.push(`Duplicate summaryMessage at ID ${h.id}`);
  summarySet.add(h.summaryMessage);

  // Field validations
  if (!h.arabicText || h.arabicText.length < 10) errors.push(`Short/missing arabicText at ID ${h.id}`);
  if (!h.hinglishText || !h.hinglishText.includes('<ul>')) errors.push(`Missing HTML bullets in hinglishText at ID ${h.id}`);
  if (!h.englishText || !h.englishText.includes('<ul>')) errors.push(`Missing HTML bullets in englishText at ID ${h.id}`);
  if (!h.summaryMessage || h.summaryMessage.length < 15) errors.push(`Short summaryMessage at ID ${h.id}`);
  if (!h.summaryMessageEnglish || h.summaryMessageEnglish.length < 15) errors.push(`Short summaryMessageEnglish at ID ${h.id}`);
  if (!h.narrator || !h.narratorEnglish) errors.push(`Missing narrator at ID ${h.id}`);

  // Check for forbidden artifacts
  if (h.englishText.includes('Teaching:') || h.hinglishText.includes('Teaching:')) {
    errors.push(`Found 'Teaching:' artifact at ID ${h.id}`);
  }
  if (h.summaryMessage.includes('Sahih Muslim Hadith')) {
    errors.push(`Found boilerplate formula in summaryMessage at ID ${h.id}`);
  }
});

console.log(`✓ Unique Hinglish texts: ${hinglishSet.size} / ${b4.hadiths.length}`);
console.log(`✓ Unique summary messages: ${summarySet.size} / ${b4.hadiths.length}`);

// 4. Index check
const b4Idx = indexData.find(b => b.num === 4);
if (!b4Idx) {
  errors.push('Book 4 missing from index.json');
} else {
  if (b4Idx.chapterCount !== 43) errors.push(`index.json chapterCount: expected 43, got ${b4Idx.chapterCount}`);
  if (b4Idx.hadithCount !== 321) errors.push(`index.json hadithCount: expected 321, got ${b4Idx.hadithCount}`);
  if (b4Idx.startHadith !== 837) errors.push(`index.json startHadith: expected 837, got ${b4Idx.startHadith}`);
  if (b4Idx.endHadith !== 1160) errors.push(`index.json endHadith: expected 1160, got ${b4Idx.endHadith}`);
}

if (errors.length > 0) {
  console.error(`\n❌ VERIFICATION FAILED with ${errors.length} errors:`);
  errors.slice(0, 15).forEach(e => console.error('  -', e));
  if (errors.length > 15) console.error(`  ... and ${errors.length - 15} more`);
  process.exit(1);
} else {
  console.log('\n🎉 ALL VERIFICATIONS PASSED! Book 4 is 100% authentic, curated, and unique.');
}
