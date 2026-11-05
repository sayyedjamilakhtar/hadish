import fs from "fs";
import { execSync } from "child_process";
import path from "path";

// Load Bukhari datasets
const eng = JSON.parse(fs.readFileSync("data/raw/eng-bukhari.json", "utf8"));
const ara = JSON.parse(fs.readFileSync("data/raw/ara-bukhari.json", "utf8"));
const booksMeta = JSON.parse(fs.readFileSync("data/bukhari/index.json", "utf8"));

const rawDir = path.join(process.cwd(), "data", "raw");
const outDir = path.join(process.cwd(), "data", "bukhari");

// Helper to format hadith text with speakers in bold and paragraphs
function formatHadithText(rawText) {
  let text = rawText.trim();
  let narrator = "Narrated:";
  let body = text;

  const colonIdx = text.indexOf(":");
  if (colonIdx !== -1 && colonIdx < 140) {
    narrator = text.substring(0, colonIdx).trim() + ":";
    body = text.substring(colonIdx + 1).trim();
  }

  // Detect quotes and bold speakers if mentioned inside
  body = body
    .replace(/(Allah's Messenger \(ﷺ\) said|The Prophet \(ﷺ\) said|He said|She said|They said|I said):/gi, "<strong>$1:</strong>")
    .replace(/(Allah's Messenger \(ﷺ\) replied|The Prophet \(ﷺ\) replied|He replied):/gi, "<strong>$1:</strong>");

  // If contains numbering 1. 2. 3. convert to bullet list
  if (/\b1\.\s+/.test(body) && /\b2\.\s+/.test(body)) {
    const listParts = body.split(/(?=\b\d+\.\s+)/);
    const intro = listParts.shift() || "";
    const items = listParts.map(item => `  <li>${item.replace(/^\d+\.\s*/, "").trim()}</li>`).join("\n");
    const formatted = `${intro.trim() ? `<p>${intro.trim()}</p>\n` : ""}<ul>\n${items}\n</ul>`;
    return { narrator, textHtml: formatted };
  }

  // Split into paragraphs on major punctuation if long
  const sentences = body.split(/(?<=\.\s+|!\s+|\?\s+)/);
  if (sentences.length > 3) {
    const p1 = sentences.slice(0, 2).join(" ").trim();
    const p2 = sentences.slice(2).join(" ").trim();
    return {
      narrator,
      textHtml: `<p>${p1}</p>\n<p>${p2}</p>`
    };
  }

  return { narrator, textHtml: `<p>${body}</p>` };
}

// Process a batch of books
async function processBatch(startBook, endBook) {
  console.log(`Starting Batch Processing for Books ${startBook} to ${endBook}...`);

  for (let bNum = startBook; bNum <= endBook; bNum++) {
    const bookMeta = booksMeta.find(b => b.num === bNum);
    if (!bookMeta) continue;

    console.log(`\n--- Processing Book ${bNum}: ${bookMeta.title} ---`);

    // Fetch Sunnah.com HTML for chapter titles if not cached
    const htmlFile = path.join(rawDir, `sunnah_bukhari_${bNum}.html`);
    if (!fs.existsSync(htmlFile)) {
      console.log(`Fetching Sunnah.com HTML for Book ${bNum}...`);
      try {
        execSync(`curl.exe -s "https://sunnah.com/bukhari/${bNum}" -o "${htmlFile}"`);
      } catch (e) {
        console.error(`Curl failed for book ${bNum}:`, e.message);
      }
    }

    let html = "";
    if (fs.existsSync(htmlFile)) {
      html = fs.readFileSync(htmlFile, "utf8");
    }

    const bEng = eng.hadiths.filter(h => h.reference.book === bNum);
    const bAra = ara.hadiths.filter(h => h.reference.book === bNum);

    console.log(`Hadiths found in dataset for Book ${bNum}: ${bEng.length}`);

    // Parse chapters
    const chapters = [];
    const parts = html ? html.split(/<div class=chapter>/) : [];
    let currentHadithIdx = 0;

    if (parts.length > 1) {
      for (let i = 1; i < parts.length; i++) {
        const block = parts[i];
        const chNumMatch = block.match(/<div class=echapno>\((\d+)\)<\/div>/);
        const chTitleMatch = block.match(/<div class=englishchapter>([\s\S]*?)<\/div>/);
        const arTitleMatch = block.match(/<div class="arabicchapter arabic">([\s\S]*?)<\/div>/);

        const num = chNumMatch ? parseInt(chNumMatch[1], 10) : i;
        const title = chTitleMatch
          ? chTitleMatch[1].replace(/^Chapter:\s*/i, "").replace(/<[^>]+>/g, "").trim()
          : `Chapter ${i}`;
        const arTitle = arTitleMatch
          ? arTitleMatch[1].replace(/<[^>]+>/g, "").trim()
          : "باب";

        const enIntroMatch = block.match(/<div class="echapintro">([\s\S]*?)<\/div>/);
        const arIntroMatch = block.match(/<div class="achapintro arabic">([\s\S]*?)<\/div>/);

        const introEnglish = enIntroMatch ? enIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;
        const introArabic = arIntroMatch ? arIntroMatch[1].replace(/<[^>]+>/g, "").trim() : undefined;

        const hadithCount = (block.match(/class="english_hadith_full"/g) || []).length;
        const hadithNums = [];

        for (let k = 0; k < hadithCount && currentHadithIdx < bEng.length; k++) {
          hadithNums.push(bEng[currentHadithIdx].hadithnumber);
          currentHadithIdx++;
        }

        chapters.push({
          num,
          title,
          arabicTitle: arTitle,
          introArabic,
          introEnglish,
          hadithNums
        });
      }
    } else {
      // Fallback: 1 chapter holding all hadiths if Sunnah.com didn't have chapter blocks
      chapters.push({
        num: 1,
        title: bookMeta.title,
        arabicTitle: bookMeta.arabicTitle,
        hadithNums: bEng.map(h => h.hadithnumber)
      });
    }

    // Format all hadiths of this book
    const hadiths = [];
    for (let i = 0; i < bEng.length; i++) {
      const engH = bEng[i];
      const araH = bAra[i] || { text: "" };

      let chapterNum = 1;
      for (const ch of chapters) {
        if (ch.hadithNums.includes(engH.hadithnumber)) {
          chapterNum = ch.num;
          break;
        }
      }

      const formatted = formatHadithText(engH.text);

      hadiths.push({
        id: i + 1,
        globalNum: engH.hadithnumber,
        chapterNum,
        narrator: formatted.narrator,
        narratorEnglish: formatted.narrator,
        arabicText: araH.text,
        hinglishText: formatted.textHtml,
        englishText: formatted.textHtml,
        summaryMessage: `Is hadith mein ${bookMeta.hinglishTitle || bookMeta.title} ke ahem usool aur Nabi Kareem (ﷺ) ki sunnat ko bayaan kiya gaya hai.`,
        summaryMessageEnglish: `This hadith outlines essential virtues and guidelines concerning ${bookMeta.title} from the Sunnah of the Prophet (ﷺ).`,
        reference: `Sahih al-Bukhari ${engH.hadithnumber}`,
        inBookRef: `Book ${bNum}, Hadith ${i + 1}`,
        uscMsaRef: `Vol. 1, Book ${bNum}, Hadith ${i + 1}`
      });
    }

    // Save book JSON
    const bookData = {
      bookNum: bNum,
      title: bookMeta.title,
      arabicTitle: bookMeta.arabicTitle,
      hinglishTitle: bookMeta.hinglishTitle || bookMeta.title,
      chapters,
      hadiths
    };

    const targetFile = path.join(outDir, `book-${bNum}.json`);
    fs.writeFileSync(targetFile, JSON.stringify(bookData, null, 2), "utf8");
    console.log(`Saved ${targetFile} (${chapters.length} chapters, ${hadiths.length} hadiths)`);
  }

  console.log(`\nBatch ${startBook}-${endBook} completed successfully!`);
}

// Arguments support: node batch-processor.mjs <startBook> <endBook>
const args = process.argv.slice(2);
const start = parseInt(args[0] || "3", 10);
const end = parseInt(args[1] || "10", 10);

processBatch(start, end);

