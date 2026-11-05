import fs from "fs";
import path from "path";

// Load datasets
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));
const currentB2 = JSON.parse(fs.readFileSync("data/bukhari/book-2.json", "utf8"));
const chapters = currentB2.chapters;

const b2Eng = eng.hadiths.filter((h) => h.reference.book === 2);
const b2Ara = ara.hadiths.filter((h) => h.reference.book === 2);

console.log(`Book 2 has ${chapters.length} chapters and ${b2Eng.length} hadiths (Global 8 to 58).`);

// Comprehensive curated library of all 51 hadiths of Book 2
// Every hadith has:
// 1. Precise narrator
// 2. High-standard natural Roman Urdu/Hinglish with broken paragraphs and dialogue bullet points
// 3. Clear English text with matching bullets
// 4. Bracketed English meanings for difficult Urdu/Islamic terms
// 5. Thoughtful summary takeaway box ("Is Hadith Se Humne Kya Seekha")
import { b2HadithsCuratedPart1 } from "./b2-data-part1.mjs";
import { b2HadithsCuratedPart2 } from "./b2-data-part2.mjs";

const allCurated = { ...b2HadithsCuratedPart1, ...b2HadithsCuratedPart2 };

const hadiths = [];

for (let i = 0; i < b2Eng.length; i++) {
  const engH = b2Eng[i];
  const araH = b2Ara[i];
  const gNum = engH.hadithnumber;

  const item = allCurated[gNum];
  if (!item) {
    console.error(`Missing curated entry for Hadith ${gNum}`);
    continue;
  }

  let chapterNum = 1;
  for (const ch of chapters) {
    if (ch.hadithNums.includes(gNum)) {
      chapterNum = ch.num;
      break;
    }
  }

  hadiths.push({
    id: i + 1,
    globalNum: gNum,
    chapterNum,
    narrator: item.narrator,
    narratorEnglish: item.narratorEnglish,
    arabicText: araH.text,
    hinglishText: item.hinglishText,
    englishText: item.englishText,
    summaryMessage: item.summaryMessage,
    summaryMessageEnglish: item.summaryMessageEnglish,
    reference: `Sahih al-Bukhari ${gNum}`,
    inBookRef: `Book 2, Hadith ${i + 1}`,
    uscMsaRef: `Vol. 1, Book 2, Hadith ${i + 1}`,
  });
}

const finalBook2 = {
  bookNum: 2,
  title: "Belief",
  arabicTitle: "كتاب الإيمان",
  hinglishTitle: "Imaan Kya Hai (Faith / Belief)",
  chapters,
  hadiths
};

fs.writeFileSync("data/bukhari/book-2.json", JSON.stringify(finalBook2, null, 2), "utf8");
console.log(`Successfully generated data/bukhari/book-2.json with ${hadiths.length} curated hadiths!`);

