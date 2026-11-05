import fs from "fs";

// Load Book 2 raw HTML and Bukhari JSONs
const html = fs.readFileSync("data/raw/sunnah_bukhari_2.html", "utf8");
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));

// 1. Extract chapters from HTML
// Patterns:
// <div class=chapter>
// <div class=echapno>(1)</div><div class=englishchapter>Chapter: ...</div>
// <div class=achapno>(1)</div><div class="arabicchapter arabic">...</div>
// </div>
// Optional: <div class="echapintro">...</div> and <div class="achapintro arabic">...</div>

const chapters = [];
const chapterRegex = /<div class=chapter>[\s\S]*?<div class=echapno>\((\d+)\)<\/div><div class=englishchapter>([\s\S]*?)<\/div>[\s\S]*?<div class="arabicchapter arabic">([\s\S]*?)<\/div>/g;

let chMatch;
while ((chMatch = chapterRegex.exec(html)) !== null) {
  const num = parseInt(chMatch[1], 10);
  const title = chMatch[2].replace(/^Chapter:\s*/i, "").replace(/<[^>]+>/g, "").trim();
  const arTitle = chMatch[3].replace(/<[^>]+>/g, "").trim();

  // Find index of this match to inspect nearby intro
  const postSnippet = html.substring(chMatch.index + chMatch[0].length, chMatch.index + chMatch[0].length + 1500);
  const nextChIndex = postSnippet.indexOf("<div class=chapter>");
  const block = nextChIndex !== -1 ? postSnippet.substring(0, nextChIndex) : postSnippet;

  const enIntroMatch = block.match(/<div class="echapintro">([\s\S]*?)<\/div>/);
  const arIntroMatch = block.match(/<div class="achapintro arabic">([\s\S]*?)<\/div>/);

  const introEnglish = enIntroMatch ? enIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;
  const introArabic = arIntroMatch ? arIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;

  chapters.push({
    num,
    title,
    arabicTitle: arTitle,
    introArabic,
    introEnglish,
    hadithNums: [] // populated below
  });
}

console.log("Total chapters extracted for Book 2:", chapters.length);
chapters.slice(0, 5).forEach(c => console.log(c.num, c.title));

