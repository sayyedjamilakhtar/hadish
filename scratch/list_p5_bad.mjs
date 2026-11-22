import fs from 'fs';

const b1 = JSON.parse(fs.readFileSync('data/muslim/book-1.json', 'utf8'));

function needsWork(h) {
  const hasTeaching = (h.hinglishText && h.hinglishText.includes('Teaching:')) || (h.englishText && h.englishText.includes('Teaching:'));
  const isEnglishInHinglish = h.hinglishText && (
    h.hinglishText.includes('It is narrated') ||
    h.hinglishText.includes('Messenger of Allah') ||
    h.hinglishText.includes('He who') ||
    h.hinglishText.includes('reported that') ||
    h.hinglishText.includes('narrated on the authority') ||
    h.hinglishText.includes('Abu Huraira reported') ||
    h.hinglishText.includes('Ibn Umar reported') ||
    h.hinglishText.includes('The Prophet (ﷺ) said') ||
    h.hinglishText.includes('A hadith like this')
  );
  const isTooShort = !h.hinglishText || h.hinglishText.length < 50;
  const isGenericSummary = !h.summaryMessage || h.summaryMessage.includes('General guidance') || h.summaryMessage.length < 20;

  return hasTeaching || isEnglishInHinglish || isTooShort || isGenericSummary;
}

const p5Bad = b1.hadiths.filter(h => h.id >= 221 && h.id <= 275 && needsWork(h));
console.log('Part 5 IDs needing work count:', p5Bad.length);
console.log('Part 5 IDs:', p5Bad.map(h => h.id));
