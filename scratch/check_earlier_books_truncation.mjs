import fs from 'fs';

for (let b = 0; b <= 6; b++) {
  const path = `data/muslim/book-${b}.json`;
  if (!fs.existsSync(path)) continue;
  const book = JSON.parse(fs.readFileSync(path, 'utf8'));
  const shortTexts = book.hadiths ? book.hadiths.filter(h => h.englishText && h.englishText.endsWith(':')) : [];
  console.log(`Book ${b}: ${book.hadiths?.length} hadiths, short texts ending with colon ':': ${shortTexts.length}`);
  if (shortTexts.length > 0) {
    console.log(`  Sample: Hadith ${shortTexts[0].id}: "${shortTexts[0].englishText}"`);
  }
}
