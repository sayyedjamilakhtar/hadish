import fs from "fs";
import path from "path";
import { translateToHinglish } from "./hinglish-converter.mjs";

const bukhariDir = path.join(process.cwd(), "data", "bukhari");

for (let bNum = 2; bNum <= 94; bNum++) {
  const filePath = path.join(bukhariDir, `book-${bNum}.json`);
  if (!fs.existsSync(filePath)) continue;

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  for (const h of data.hadiths) {
    // Convert englishText into real readable Hinglish for hinglishText
    h.hinglishText = translateToHinglish(h.englishText);

    // Update narrator for Urdu view
    h.narrator = h.narratorEnglish.replace(/Narrated\s+/i, "Riwayat hai: ");
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

console.log("Successfully converted all Books 2-94 into authentic readable Hinglish!");

