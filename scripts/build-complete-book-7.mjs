import fs from "fs";
import { b7Data } from "./b7-data.mjs";

console.log(`Loaded ${Object.keys(b7Data).length} handcrafted Hadiths for Section 7 (Tayammum).`);

const b7Path = "data/bukhari/book-7.json";
const book7 = JSON.parse(fs.readFileSync(b7Path, "utf8"));

// Clean chapter headers and numbers (1 to 9)
book7.chapters = book7.chapters.map((c, idx) => {
  const chapterNumber = idx + 1;
  let title = c.title || "";
  let arabicTitle = c.arabicTitle || "";

  if (chapterNumber === 1 && (title === "Chapter" || title.trim() === "")) {
    title = "Tayammum (Introduction) and the Verse: '...then perform Tayammum with clean earth...'";
    arabicTitle = "باب التَّيَمُّمِ وَقَوْلُ اللَّهِ تَعَالَى: {فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا}";
  } else if (chapterNumber === 9 && (title === "Chapter" || title.trim() === "")) {
    title = "Tayammum with clean earth is sufficient for a Junub when water is unavailable";
    arabicTitle = "باب التَّيَمُّمِ لِلْجُنُبِ إِذَا لَمْ يَجِدِ الْمَاءَ";
  }

  return {
    ...c,
    num: chapterNumber,
    title,
    arabicTitle
  };
});

// Update each hadith's chapterNum based on chapters
book7.chapters.forEach(c => {
  if (c.hadithNums && Array.isArray(c.hadithNums)) {
    c.hadithNums.forEach(num => {
      const h = book7.hadiths.find(x => x.globalNum === num);
      if (h) h.chapterNum = c.num;
    });
  }
});

let updatedCount = 0;
for (const h of book7.hadiths) {
  const curated = b7Data[h.globalNum];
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

fs.writeFileSync(b7Path, JSON.stringify(book7, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} / ${book7.hadiths.length} hadiths in ${b7Path}!`);

