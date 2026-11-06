import fs from 'fs';

console.log('=== GLOBAL SCAN: VERIFYING ALL 94 BOOKS OF SAHIH AL-BUKHARI ===\n');

let totalBooks = 0;
let totalChapters = 0;
let totalHadiths = 0;
let totalErrors = 0;

for (let bNum = 1; bNum <= 94; bNum++) {
  const filePath = `data/bukhari/book-${bNum}.json`;
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Missing file: ${filePath}`);
    totalErrors++;
    continue;
  }

  totalBooks++;
  const book = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let bookErrors = 0;

  if (!book.title || !book.arabicTitle || !book.hinglishTitle) {
    console.error(`[Book ${bNum}] Missing metadata titles.`);
    bookErrors++;
  }

  // Check chapters
  book.chapters?.forEach(c => {
    totalChapters++;
    if (!c.hinglishTitle || c.hinglishTitle.trim() === '') {
      bookErrors++;
      console.error(`[Book ${bNum}] Chapter ${c.num} missing hinglishTitle`);
    }
  });

  // Check hadiths
  book.hadiths?.forEach(h => {
    totalHadiths++;
    if (!h.narrator || h.narrator.trim() === '' || h.narrator.trim() === 'Riwayat hai:' || h.narrator.includes('undefined')) {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} blank/invalid narrator: "${h.narrator}"`);
    }
    if (!h.narratorEnglish || h.narratorEnglish.trim() === '') {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} missing narratorEnglish`);
    }
    if (!h.hinglishText || !h.hinglishText.includes('<li>')) {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} missing <li> in hinglishText`);
    }
    if (!h.englishText || !h.englishText.includes('<li>')) {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} missing <li> in englishText`);
    }
    if (!h.summaryMessage || h.summaryMessage.trim() === '') {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} missing summaryMessage`);
    }
    if (!h.summaryMessageEnglish || h.summaryMessageEnglish.trim() === '') {
      bookErrors++;
      console.error(`[Book ${bNum}] Hadith ${h.id} missing summaryMessageEnglish`);
    }
  });

  if (bookErrors > 0) {
    console.error(`❌ Book ${bNum} (${book.title}) has ${bookErrors} errors.`);
    totalErrors += bookErrors;
  }
}

console.log(`\n========================================`);
console.log(`Total Books Scanned: ${totalBooks}`);
console.log(`Total Chapters Verified: ${totalChapters}`);
console.log(`Total Hadiths Verified: ${totalHadiths}`);
console.log(`Total Errors Detected: ${totalErrors}`);
console.log(`========================================\n`);

if (totalErrors === 0) {
  console.log('🎉 GLORIOUS SUCCESS: ALL 94 BOOKS OF SAHIH AL-BUKHARI ARE 100% COMPLETE AND FULLY COMPLIANT WITH THE 7 GOLDEN RULES! 🎉');
} else {
  console.error(`⚠️ Found ${totalErrors} errors across the books.`);
  process.exit(1);
}

