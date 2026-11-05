import fs from 'fs';
import path from 'path';
import { b9Part1 } from './b9-data-part1.mjs';
import { b9Part2 } from './b9-data-part2.mjs';

const combined = {
  ...b9Part1,
  ...b9Part2
};

console.log(`Loaded ${Object.keys(combined).length} handcrafted Hadiths for Section 9 (Times of the Prayers / Mawaqit as-Salat).`);

const b9Path = path.resolve('data/bukhari/book-9.json');
const b9 = JSON.parse(fs.readFileSync(b9Path, 'utf8'));

let updatedCount = 0;
b9.hadiths = b9.hadiths.map(h => {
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

fs.writeFileSync(b9Path, JSON.stringify(b9, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} / ${b9.hadiths.length} hadiths in data/bukhari/book-9.json!`);

