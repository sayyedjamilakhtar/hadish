import fs from "fs";
import { b5Part1 } from "./b5-data-part1.mjs";
import { b5Part2 } from "./b5-data-part2.mjs";

const ALL_B5_HADITHS = {
  ...b5Part1,
  ...b5Part2
};

console.log(`Loaded ${Object.keys(ALL_B5_HADITHS).length} handcrafted Hadiths for Section 5 (Ghusl).`);

// Read existing book-5.json
const b5Path = "data/bukhari/book-5.json";
const book5 = JSON.parse(fs.readFileSync(b5Path, "utf8"));

let updatedCount = 0;
for (const h of book5.hadiths) {
  const curated = ALL_B5_HADITHS[h.globalNum];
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

// Ensure chapter titles and numbers are clean
book5.chapters = book5.chapters.map((c, idx) => ({
  ...c,
  num: c.num || idx + 1
}));

fs.writeFileSync(b5Path, JSON.stringify(book5, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} / ${book5.hadiths.length} hadiths in ${b5Path}!`);

