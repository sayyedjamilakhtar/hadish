import fs from "fs";
import { b8Part1 } from "./b8-data-part1.mjs";
import { b8Part2 } from "./b8-data-part2.mjs";
import { b8Part3 } from "./b8-data-part3.mjs";
import { b8Part4 } from "./b8-data-part4.mjs";

const ALL_B8_HADITHS = {
  ...b8Part1,
  ...b8Part2,
  ...b8Part3,
  ...b8Part4
};

console.log(`Loaded ${Object.keys(ALL_B8_HADITHS).length} handcrafted Hadiths for Section 8 (Prayers / Salat).`);

const b8Path = "data/bukhari/book-8.json";
const book8 = JSON.parse(fs.readFileSync(b8Path, "utf8"));

// Clean chapter headers and numbers (1 to 109)
book8.chapters = book8.chapters.map((c, idx) => {
  const chapterNumber = idx + 1;
  let title = c.title || "";
  let arabicTitle = c.arabicTitle || "";

  if (chapterNumber === 55 && (title === "Chapter" || title.trim() === "")) {
    title = "Prohibition of taking graves as places of worship";
    arabicTitle = "باب كَرَاهِيَةِ اتِّخَاذِ الْمَسَاجِدِ عَلَى الْقُبُورِ";
  } else if (chapterNumber === 97 && (title === "Chapter" || title.trim() === "")) {
    title = "Offering prayer inside the Ka'ba";
    arabicTitle = "باب الصَّلاَةِ فِي الْكَعْبَةِ";
  }

  return {
    ...c,
    num: chapterNumber,
    title,
    arabicTitle
  };
});

// Update each hadith's chapterNum based on chapters
book8.chapters.forEach(c => {
  if (c.hadithNums && Array.isArray(c.hadithNums)) {
    c.hadithNums.forEach(num => {
      const h = book8.hadiths.find(x => x.globalNum === num);
      if (h) h.chapterNum = c.num;
    });
  }
});

let updatedCount = 0;
for (const h of book8.hadiths) {
  const curated = ALL_B8_HADITHS[h.globalNum];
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

fs.writeFileSync(b8Path, JSON.stringify(book8, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} / ${book8.hadiths.length} hadiths in ${b8Path}!`);

