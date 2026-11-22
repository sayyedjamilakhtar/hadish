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

const p2Bad = b1.hadiths.filter(h => h.id >= 56 && h.id <= 110 && needsWork(h));
console.log('Part 2 IDs needing work count:', p2Bad.length);
console.log('Part 2 IDs:', p2Bad.map(h => h.id));
