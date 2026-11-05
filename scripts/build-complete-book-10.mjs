import fs from 'fs';
import path from 'path';
import { b10Part1 } from './b10-data-part1.mjs';
import { b10Part2 } from './b10-data-part2.mjs';
import { b10Part3 } from './b10-data-part3.mjs';
import { b10Part4 } from './b10-data-part4.mjs';

const combined = {
  ...b10Part1,
  ...b10Part2,
  ...b10Part3,
  ...b10Part4
};

console.log(`Loaded ${Object.keys(combined).length} handcrafted Hadiths for Section 10 (Call to Prayers / Adhaan).`);

const b10Path = path.resolve('data/bukhari/book-10.json');
const b10 = JSON.parse(fs.readFileSync(b10Path, 'utf8'));

// Fix generic Chapter 90
if (b10.chapters) {
  b10.chapters = b10.chapters.map(c => {
    if (c.num === 90 || c.id === 90) {
      return {
        ...c,
        title: "Prolonging bowing and prostrations in the eclipse prayer",
        arabicTitle: "باب طُولِ الرُّكُوعِ وَالسُّجُودِ فِي صَلاَةِ الْكُسُوفِ"
      };
    }
    return c;
  });
}

let updatedCount = 0;
b10.hadiths = b10.hadiths.map(h => {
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

fs.writeFileSync(b10Path, JSON.stringify(b10, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} / ${b10.hadiths.length} hadiths in data/bukhari/book-10.json!`);

