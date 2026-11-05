import fs from "fs";

const html = fs.readFileSync("data/raw/sunnah_bukhari_2.html", "utf8");
const parts = html.split(/<div class=chapter>/);

for (let i = 1; i < parts.length; i++) {
  const block = parts[i];
  const hadithCount = (block.match(/class="english_hadith_full"/g) || []).length;
  const chNumMatch = block.match(/<div class=echapno>\((\d+)\)<\/div>/);
  const chTitleMatch = block.match(/<div class=englishchapter>([\s\S]*?)<\/div>/);
  const chNum = chNumMatch ? chNumMatch[1] : `?`;
  const chTitle = chTitleMatch ? chTitleMatch[1].replace(/<[^>]+>/g, '').trim().substring(0, 45) : "";
  console.log(`Ch ${chNum}: ${hadithCount} hadiths | ${chTitle}`);
}
