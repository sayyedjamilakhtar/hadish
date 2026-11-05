import fs from 'fs';
import path from 'path';
import { b11Part1 } from './b11-data-part1.mjs';
import { b11Part2 } from './b11-data-part2.mjs';

const combined = {
  ...b11Part1,
  ...b11Part2
};

console.log(`Loaded ${Object.keys(combined).length} handcrafted Hadiths for Section 11 (Friday Prayer / كتاب الجمعة).`);

const b11Path = path.resolve('data/bukhari/book-11.json');
const b11 = JSON.parse(fs.readFileSync(b11Path, 'utf8'));

// Fix generic chapters
if (b11.chapters) {
  b11.chapters = b11.chapters.map(c => {
    if (c.num === 5 || c.id === 5) {
      return {
        ...c,
        title: "Ablution for the Friday prayer",
        arabicTitle: "باب الْوُضُوءِ يَوْمَ الْجُمُعَةِ"
      };
    }
    if (c.num === 13 || c.id === 13) {
      return {
        ...c,
        title: "Permission for women to go to the mosques for Friday and night prayers",
        arabicTitle: "باب إِذْنِ النِّسَاءِ لِلْخُرُوجِ إِلَى الْمَسَاجِدِ"
      };
    }
    return c;
  });
}

let updatedCount = 0;
b11.hadiths = b11.hadiths.map(h => {
  const gNum = String(h.globalNum);
  const data = combined[gNum] || combined[h.globalNum];
  if (data) {
    updatedCount++;
    return {
      ...h,
      narrator: data.narrator || h.narrator,
      narratorEnglish: data.narratorEnglish || h.narratorEnglish,
      hinglishText: data.hinglishText,
      englishText: data.englishText,
      summaryMessage: data.summaryMessage,
      summaryMessageEnglish: data.summaryMessageEnglish
    };
  } else {
    console.warn(`Warning: Missing handcrafted data for Hadith ${h.globalNum}`);
    return h;
  }
});

fs.writeFileSync(b11Path, JSON.stringify(b11, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} / ${b11.hadiths.length} hadiths in data/bukhari/book-11.json!`);

