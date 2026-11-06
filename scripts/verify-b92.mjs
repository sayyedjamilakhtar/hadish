import fs from 'fs';

const book = JSON.parse(fs.readFileSync('data/bukhari/book-92.json', 'utf8'));

let errors = 0;

console.log(`Verifying Book 92: ${book.title}...`);
console.log(`Total chapters: ${book.chapters.length}, Total hadiths: ${book.hadiths.length}`);

// Check chapters
book.chapters.forEach((c) => {
  if (!c.hinglishTitle || c.hinglishTitle.trim() === '') {
    console.error(`Chapter ${c.num} missing hinglishTitle`);
    errors++;
  }
  if (!c.arabicTitle || c.arabicTitle.trim() === '') {
    console.error(`Chapter ${c.num} missing arabicTitle`);
    errors++;
  }
});

// Check hadiths
book.hadiths.forEach((h) => {
  if (!h.narrator || h.narrator.trim() === '' || h.narrator.includes('undefined')) {
    console.error(`Hadith ${h.id} invalid narrator: ${h.narrator}`);
    errors++;
  }
  if (!h.narratorEnglish || h.narratorEnglish.trim() === '') {
    console.error(`Hadith ${h.id} missing narratorEnglish`);
    errors++;
  }
  if (!h.hinglishText || !h.hinglishText.includes('<li>')) {
    console.error(`Hadith ${h.id} missing <li> in hinglishText`);
    errors++;
  }
  if (!h.englishText || !h.englishText.includes('<li>')) {
    console.error(`Hadith ${h.id} missing <li> in englishText`);
    errors++;
  }
  if (!h.summaryMessage || h.summaryMessage.trim() === '') {
    console.error(`Hadith ${h.id} missing summaryMessage`);
    errors++;
  }
  if (!h.summaryMessageEnglish || h.summaryMessageEnglish.trim() === '') {
    console.error(`Hadith ${h.id} missing summaryMessageEnglish`);
    errors++;
  }
});

if (errors === 0) {
  console.log('✅ ALL VERIFICATIONS PASSED FOR BOOK 92! 0 ERRORS.');
} else {
  console.error(`❌ FOUND ${errors} ERRORS IN BOOK 92.`);
  process.exit(1);
}

