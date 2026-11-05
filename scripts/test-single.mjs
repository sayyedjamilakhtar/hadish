import fs from "fs";
import { formatDialogueHtml } from "./formatter.mjs";
import { translateToHinglish } from "./hinglish-converter.mjs";

const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const h59 = eng.hadiths.find(h => h.hadithnumber === 59);

console.log("RAW TEXT:\n", h59.text);

const formatted = formatDialogueHtml(h59.text);
console.log("\n--- FORMATTED NARRATOR ---");
console.log(formatted.narrator);

console.log("\n--- FORMATTED ENGLISH HTML ---");
console.log(formatted.html);

const hinglishHtml = translateToHinglish(formatted.html);
console.log("\n--- HINGLISH HTML ---");
console.log(hinglishHtml);

