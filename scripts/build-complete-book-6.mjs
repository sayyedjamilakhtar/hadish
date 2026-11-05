import fs from "fs";
import { b6Part1 } from "./b6-data-part1.mjs";
import { b6Part2 } from "./b6-data-part2.mjs";

const ALL_B6_HADITHS = {
  ...b6Part1,
  ...b6Part2
};

console.log(`Loaded ${Object.keys(ALL_B6_HADITHS).length} handcrafted Hadiths for Section 6 (Menstrual Periods).`);

const b6Path = "data/bukhari/book-6.json";
const book6 = JSON.parse(fs.readFileSync(b6Path, "utf8"));

// Clean chapter numbering (1 to 31)
book6.chapters = book6.chapters.map((c, idx) => {
  const chapterNumber = idx + 1;
  let title = c.title || "";
  let arabicTitle = c.arabicTitle || "";
  if (chapterNumber === 31 && (!title || title.trim() === "")) {
    title = "A menstruating woman sitting near someone who is praying";
    arabicTitle = "باب حَيْضِ الْمَرْأَةِ إِذَا كَانَتْ تَقْعُدُ عِنْدَ الْمُصَلِّي";
  }
  return {
    ...c,
    num: chapterNumber,
    title,
    arabicTitle
  };
});

// Update each hadith's chapterNum based on the chapters array
book6.chapters.forEach(c => {
  if (c.hadithNums && Array.isArray(c.hadithNums)) {
    c.hadithNums.forEach(num => {
      const h = book6.hadiths.find(x => x.globalNum === num);
      if (h) h.chapterNum = c.num;
    });
  }
});

let updatedCount = 0;
for (const h of book6.hadiths) {
  const curated = ALL_B6_HADITHS[h.globalNum];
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

fs.writeFileSync(b6Path, JSON.stringify(book6, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} / ${book6.hadiths.length} hadiths in ${b6Path}!`);

