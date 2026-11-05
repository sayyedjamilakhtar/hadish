import fs from "fs";
import path from "path";
import { formatDialogueHtml } from "./formatter.mjs";
import { GLOSSARY } from "./glossary.mjs";

const bukhariDir = path.join(process.cwd(), "data", "bukhari");

// Helper to gloss Urdu text with bracketed English meanings
function glossUrduText(html) {
  let res = html;
  for (const [k, v] of Object.entries(GLOSSARY)) {
    const reg = new RegExp(`\\b${k}\\b`, "gi");
    res = res.replace(reg, `${k} (${v})`);
  }
  return res;
}

// Transform all books from 3 to 94
for (let bNum = 3; bNum <= 94; bNum++) {
  const filePath = path.join(bukhariDir, `book-${bNum}.json`);
  if (!fs.existsSync(filePath)) continue;

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  let updatedCount = 0;

  for (const h of data.hadiths) {
    // Format English
    const engFormatted = formatDialogueHtml(h.englishText.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));

    // Format Urdu/Hinglish
    const rawUrdu = h.hinglishText.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const urduFormatted = formatDialogueHtml(rawUrdu, true);
    const urduGlossed = glossUrduText(urduFormatted.html);

    h.englishText = engFormatted.html;
    h.hinglishText = urduGlossed;
    h.narrator = engFormatted.narrator;
    h.narratorEnglish = engFormatted.narrator;
    updatedCount++;
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  console.log(`Updated Book ${bNum}: ${updatedCount} hadiths formatted with dialogue bullets & broken paragraphs.`);
}

console.log("All Books from 3 to 94 successfully reformatted!");

