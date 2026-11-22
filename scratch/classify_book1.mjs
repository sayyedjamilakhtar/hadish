import fs from 'fs';

const b1 = JSON.parse(fs.readFileSync('data/muslim/book-1.json', 'utf8'));

const pristine = [];
const needWork = [];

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
    needWork.push({
      id: h.id,
      reasons: { hasTeaching, isEnglishInHinglish, isTooShort, isGenericSummary }
    });
  } else {
    pristine.push(h.id);
  }
});

console.log('Total hadiths:', b1.hadiths.length);
console.log('Pristine count:', pristine.length);
console.log('Need work count:', needWork.length);
console.log('Pristine IDs sample:', pristine.slice(0, 15));
console.log('Need work IDs sample:', needWork.slice(0, 10).map(x => x.id));
