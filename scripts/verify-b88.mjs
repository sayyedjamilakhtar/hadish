import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-88.json', 'utf8'));

let errors = [];

// 1. Check title
if (!b.title || !b.arabicTitle || !b.hinglishTitle) {
  errors.push(`Book title fields incomplete: title=${b.title}, arabicTitle=${b.arabicTitle}, hinglishTitle=${b.hinglishTitle}`);
}

// 2. Check chapters
if (!b.chapters || b.chapters.length === 0) {
  errors.push('No chapters found');
} else {
  b.chapters.forEach((c, idx) => {
    if (!c.num || !c.title || !c.arabicTitle || !c.hinglishTitle) {
      errors.push(`Chapter ${idx + 1} missing required fields: ${JSON.stringify(c)}`);
    }
    if ((c.introArabic || c.introEnglish) && !c.introHinglish) {
      errors.push(`Chapter ${c.num} missing introHinglish`);
    }
  });
}

// 3. Check hadiths
if (!b.hadiths || b.hadiths.length === 0) {
  errors.push('No hadiths found');
} else {
  b.hadiths.forEach((h, idx) => {
    const num = h.id || (idx + 1);
    
    // Narrator checks
    if (!h.narrator || h.narrator.trim() === 'Riwayat hai:' || h.narrator.trim() === 'Riwayat hai:  se:' || h.narrator.includes('undefined')) {
      errors.push(`Hadith ${num} has invalid narrator: ${h.narrator}`);
    }
    if (!h.narratorEnglish || h.narratorEnglish.includes('undefined')) {
      errors.push(`Hadith ${num} has invalid narratorEnglish: ${h.narratorEnglish}`);
    }

    // Hinglish checks
    if (!h.hinglishText || h.hinglishText.length < 20) {
      errors.push(`Hadith ${num} hinglishText is too short or missing`);
    }
    if (!h.hinglishText.includes('<li>')) {
      errors.push(`Hadith ${num} hinglishText missing <li> dialog tag`);
    }
    if (h.hinglishText.includes('used to offer') || h.hinglishText.includes('Narrated') || h.hinglishText.includes('Allah\'s Messenger said:')) {
      errors.push(`Hadith ${num} contains untranslated raw English fragments`);
    }

    // English text checks
    if (!h.englishText || h.englishText.length < 20) {
      errors.push(`Hadith ${num} englishText is too short or missing`);
    }
    if (!h.englishText.includes('<li>')) {
      errors.push(`Hadith ${num} englishText missing <li> dialog tag`);
    }

    // Summary checks
    if (!h.summaryMessage || h.summaryMessage.length < 5) {
      errors.push(`Hadith ${num} missing or short summaryMessage`);
    }
    if (!h.summaryMessageEnglish || h.summaryMessageEnglish.length < 5) {
      errors.push(`Hadith ${num} missing or short summaryMessageEnglish`);
    }

    // Arabic text check
    if (!h.arabicText || h.arabicText.length < 5) {
      errors.push(`Hadith ${num} missing arabicText`);
    }
  });
}

console.log(`=== Verification for Book 88 ===`);
console.log(`Total Chapters: ${b.chapters?.length}`);
console.log(`Total Hadiths: ${b.hadiths?.length}`);
console.log(`Total Errors: ${errors.length}`);

if (errors.length > 0) {
  console.log('Errors found:');
  errors.slice(0, 20).forEach(e => console.log(' - ' + e));
  process.exit(1);
} else {
  console.log('SUCCESS: Book 88 passed all 7 Golden Rules verification with 0 errors!');
}

