import fs from "fs";
import { b4Part1 } from "./b4-data-part1.mjs";
import { b4Part2 } from "./b4-data-part2.mjs";
import { b4Part3 } from "./b4-data-part3.mjs";

const ALL_B4_HADITHS = {
  ...b4Part1,
  ...b4Part2,
  ...b4Part3
};

console.log(`Loaded ${Object.keys(ALL_B4_HADITHS).length} handcrafted Hadiths for Section 4.`);

// Read raw book-4
const b4Path = "data/bukhari/book-4.json";
const book4 = JSON.parse(fs.readFileSync(b4Path, "utf8"));

let updatedCount = 0;
for (const h of book4.hadiths) {
  const curated = ALL_B4_HADITHS[h.globalNum];
  if (curated) {
    if (curated.narrator) h.narrator = curated.narrator;
    if (curated.narratorEnglish) h.narratorEnglish = curated.narratorEnglish;
    if (curated.hinglishText) h.hinglishText = curated.hinglishText;
    if (curated.englishText) h.englishText = curated.englishText;
    if (curated.summaryMessage) h.summaryMessage = curated.summaryMessage;
    if (curated.summaryMessageEnglish) h.summaryMessageEnglish = curated.summaryMessageEnglish;
    updatedCount++;
  } else {
    console.warn(`Warning: Missing handcrafted data for Hadith ${h.globalNum}`);
  }
}

fs.writeFileSync(b4Path, JSON.stringify(book4, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} / ${book4.hadiths.length} hadiths in ${b4Path}!`);
