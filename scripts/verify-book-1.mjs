import fs from 'fs';

const b1 = JSON.parse(fs.readFileSync('data/muslim/book-1.json', 'utf8'));

console.log('--- AUDIT: Sahih Muslim Book 1 ---');
console.log(`Title: ${b1.title} (${b1.hinglishTitle})`);
console.log(`Chapters: ${b1.chapters.length}`);
console.log(`Hadiths: ${b1.hadiths.length}`);

let errors = [];

// 1. Check chapter continuity
for (let c = 1; c <= 92; c++) {
  const chap = b1.chapters.find(x => x.num === c);
  if (!chap) errors.push(`Missing chapter ${c}`);
  else if (!chap.hadithNums || chap.hadithNums.length === 0) {
    errors.push(`Chapter ${c} has no hadiths assigned`);
  }
}

// 2. Check hadith continuity
for (let h = 1; h <= 439; h++) {
  const hadith = b1.hadiths.find(x => x.id === h);
  if (!hadith) {
    errors.push(`Missing hadith ID ${h}`);
    continue;
  }

  // Check required fields
  if (!hadith.narrator || hadith.narrator.length < 3) errors.push(`Hadith ${h} has invalid narrator`);
  if (!hadith.arabicText || hadith.arabicText.length < 5) errors.push(`Hadith ${h} has invalid arabicText`);
  if (!hadith.hinglishText || hadith.hinglishText.length < 10) errors.push(`Hadith ${h} has invalid hinglishText`);
  if (!hadith.englishText || hadith.englishText.length < 10) errors.push(`Hadith ${h} has invalid englishText`);
  if (!hadith.summaryMessage || hadith.summaryMessage.length < 5) errors.push(`Hadith ${h} has invalid summaryMessage`);

  // Check chapter validity
  if (!hadith.chapterNum || hadith.chapterNum < 1 || hadith.chapterNum > 92) {
    errors.push(`Hadith ${h} has invalid chapterNum: ${hadith.chapterNum}`);
  }

  // Check for artifacts
  const combined = `${hadith.hinglishText} ${hadith.narrator} ${hadith.summaryMessage}`;
  if (combined.includes('Teaching:')) errors.push(`Hadith ${h} contains 'Teaching:'`);
  if (hadith.hinglishText.includes('Abu Huraira reported')) errors.push(`Hadith ${h} hinglish contains 'Abu Huraira reported'`);
  if (hadith.hinglishText.includes('It is narrated')) errors.push(`Hadith ${h} hinglish contains 'It is narrated'`);
  if (hadith.hinglishText.includes('Messenger of Allah')) errors.push(`Hadith ${h} hinglish contains 'Messenger of Allah'`);
  if (hadith.hinglishText.includes('It is reported')) errors.push(`Hadith ${h} hinglish contains 'It is reported'`);
  if (hadith.summaryMessage.includes('Tawheed, Imaan ki shartein, Sunnat se muhabbat aur aamaal ki qabooliyat ka bayanaat')) {
    errors.push(`Hadith ${h} has repetitive generic fallback summary!`);
  }
}

console.log(`Total errors found: ${errors.length}`);
if (errors.length > 0) {
  console.error('Errors:', errors.slice(0, 20));
  process.exit(1);
} else {
  console.log('✅ ALL 92 CHAPTERS & 439 HADITHS PASSED 100% OF VALIDATION CHECKS!');
}
