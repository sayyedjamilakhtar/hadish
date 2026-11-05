import fs from "fs";

const urd = JSON.parse(fs.readFileSync("data/raw/urd-bukhari.json", "utf8"));
const wordCount = new Map();
for (const h of urd.hadiths) {
  const words = h.text.split(/[\s\(\)\{\}\[\]،۔:\"\'؟\-\/]+/);
  for (const w of words) {
    if (!w) continue;
    wordCount.set(w, (wordCount.get(w) || 0) + 1);
  }
}
console.log("Total unique words in urd-bukhari:", wordCount.size);
const sorted = [...wordCount.entries()].sort((a,b) => b[1] - a[1]);
console.log("Top 40 most frequent words:");
console.log(sorted.slice(0, 40));

