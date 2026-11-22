import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
// check variants
const b1 = JSON.parse(fs.readFileSync('data/muslim/book-1.json', 'utf8'));

// Find the 257 hadiths needing work
const needWorkIds = [];
b1.hadiths.forEach(h => {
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

  if (hasTeaching || isEnglishInHinglish || isTooShort || isGenericSummary) {
    needWorkIds.push(h.id);
  }
});

let shortVariants = 0;
let longNarrations = 0;

needWorkIds.forEach(id => {
  const item = cw.find(x => x.id === id);
  const eng = item ? item.english : '';
  const isVariant = eng.length < 250 || 
    eng.includes('This hadith has been narrated') || 
    eng.includes('A hadith like this') || 
    eng.includes('transmitted by another chain') ||
    eng.includes('with the same chain') ||
    eng.includes('with a slight variation');
  
  if (isVariant) shortVariants++;
  else longNarrations++;
});

console.log('Total needing work:', needWorkIds.length);
console.log('Short isnad variants (< 250 chars or chain addition):', shortVariants);
console.log('Substantive long narrations:', longNarrations);
