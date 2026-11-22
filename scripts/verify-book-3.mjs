import fs from 'fs';

const b3 = JSON.parse(fs.readFileSync('data/muslim/book-3.json', 'utf8'));
const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));

console.log('=== VERIFYING BOOK 3 ===');
console.log(`Title: ${b3.title}`);
console.log(`Chapters: ${b3.chapters.length}`);
console.log(`Hadiths: ${b3.hadiths.length}`);

let errors = 0;

// 1. Check Chapters
if (b3.chapters.length !== 32) {
  console.error(`ERROR: Expected 32 chapters, got ${b3.chapters.length}`);
  errors++;
}

for (let i = 0; i < b3.chapters.length; i++) {
  const c = b3.chapters[i];
  if (c.num !== i + 1) {
    console.error(`ERROR: Chapter index ${i} has num ${c.num}`);
    errors++;
  }
  if (!c.title || !c.arabicTitle || !c.hinglishTitle || !c.hadithNums || c.hadithNums.length === 0) {
    console.error(`ERROR: Chapter ${c.num} has missing fields or empty hadithNums`);
    errors++;
  }
}

// 2. Check Hadiths
if (b3.hadiths.length !== 157) {
  console.error(`ERROR: Expected 157 hadiths, got ${b3.hadiths.length}`);
  errors++;
}

const summarySet = new Set();
const summaryEngSet = new Set();
const hinglishTextSet = new Set();

const allSrc = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));

for (let i = 0; i < b3.hadiths.length; i++) {
  const h = b3.hadiths[i];
  const expectedId = i + 1;
  const expectedGlobal = allSrc[i].hadithnumber;

  if (h.id !== expectedId) {
    console.error(`ERROR: Hadith at index ${i} has id ${h.id}, expected ${expectedId}`);
    errors++;
  }
  if (h.globalNum !== expectedGlobal) {
    console.error(`ERROR: Hadith ${h.id} has globalNum ${h.globalNum}, expected ${expectedGlobal}`);
    errors++;
  }
  if (h.chapterNum < 1 || h.chapterNum > 32) {
    console.error(`ERROR: Hadith ${h.id} has invalid chapterNum ${h.chapterNum}`);
    errors++;
  }

  // Check required non-empty fields
  const fields = ['narrator', 'narratorEnglish', 'arabicText', 'hinglishText', 'englishText', 'summaryMessage', 'summaryMessageEnglish', 'reference', 'inBookRef'];
  for (const f of fields) {
    if (!h[f] || typeof h[f] !== 'string' || h[f].trim() === '') {
      console.error(`ERROR: Hadith ${h.id} missing field ${f}`);
      errors++;
    }
  }

  // Check for unwanted tags or artifacts
  if (h.englishText.includes('Teaching:') || h.hinglishText.includes('Teaching:')) {
    console.error(`ERROR: Hadith ${h.id} contains 'Teaching:' tag`);
    errors++;
  }

  if (h.summaryMessage.includes('Sahih Muslim Hadith') || h.summaryMessage.includes('is hadith se maloom')) {
    console.error(`ERROR: Hadith ${h.id} has generic summary boilerplate: ${h.summaryMessage}`);
    errors++;
  }

  // Uniqueness check
  summarySet.add(h.summaryMessage.trim());
  summaryEngSet.add(h.summaryMessageEnglish.trim());
  hinglishTextSet.add(h.hinglishText.trim());
}

if (summarySet.size !== 157) {
  console.error(`ERROR: Found duplicate summaryMessage! Unique: ${summarySet.size}/157`);
  errors++;
}

if (summaryEngSet.size !== 157) {
  console.error(`ERROR: Found duplicate summaryMessageEnglish! Unique: ${summaryEngSet.size}/157`);
  errors++;
}

if (hinglishTextSet.size !== 157) {
  console.error(`ERROR: Found duplicate hinglishText! Unique: ${hinglishTextSet.size}/157`);
  errors++;
}

// 3. Check index.json
const b3Idx = idx[3];
if (b3Idx.num !== 3 || b3Idx.chapterCount !== 32 || b3Idx.hadithCount !== 157) {
  console.error(`ERROR: index.json Book 3 mismatch:`, b3Idx);
  errors++;
}

console.log('=== VERIFICATION SUMMARY ===');
console.log(`Unique Hinglish Texts: ${hinglishTextSet.size} / 157`);
console.log(`Unique Summary Messages (Urdu): ${summarySet.size} / 157`);
console.log(`Unique Summary Messages (English): ${summaryEngSet.size} / 157`);
console.log(`Total Errors: ${errors}`);

if (errors === 0) {
  console.log('SUCCESS: Book 3 is 100% verified and pristine!');
} else {
  process.exit(1);
}
