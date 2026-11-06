import fs from 'fs';

const bookNum = process.argv[2] || 19;
const b = JSON.parse(fs.readFileSync(`data/bukhari/book-${bookNum}.json`, 'utf8'));

console.log(`=== Book ${bookNum}: ${b.title} (${b.arabicTitle}) ===`);
console.log(`Total chapters: ${b.chapters?.length}, Total hadiths: ${b.hadiths?.length}`);

let chaptersWithIntros = 0;
let chaptersMissingHinglishIntro = 0;
b.chapters?.forEach(c => {
  if (c.introArabic || c.introEnglish || c.introHinglish) {
    chaptersWithIntros++;
    if (!c.introHinglish) {
      chaptersMissingHinglishIntro++;
      console.log(`[Missing introHinglish] Ch ${c.num}: "${c.title}"`);
      console.log(`   IntroEn: ${c.introEnglish}`);
    }
  }
});

let blankNarrators = 0;
let unupdatedHadiths = 0;
b.hadiths?.forEach(h => {
  if (!h.narrator || h.narrator.trim() === 'Riwayat hai:' || h.narrator.trim() === 'Riwayat hai:  se:' || h.narrator.includes('undefined')) {
    blankNarrators++;
  }
  if (!h.hinglishText || !h.hinglishText.includes('<li>') || h.hinglishText.includes('used to offer') || h.hinglishText.includes('Narrated') || !h.summaryMessage) {
    unupdatedHadiths++;
  }
});

console.log(`\nStatus:`);
console.log(`- Chapters with intros: ${chaptersWithIntros}`);
console.log(`- Chapters missing introHinglish: ${chaptersMissingHinglishIntro}`);
console.log(`- Blank narrators: ${blankNarrators}`);
console.log(`- Unupdated hadiths: ${unupdatedHadiths}`);

