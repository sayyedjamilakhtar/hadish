import fs from 'fs';

async function main() {
  console.log('Loading curated modules...');
  const [p1, p2, p3, p4, p5, p6, p7, p8, supp, f60] = await Promise.all([
    import('./curated-b1-part1.mjs'),
    import('./curated-b1-part2.mjs'),
    import('./curated-b1-part3.mjs'),
    import('./curated-b1-part4.mjs'),
    import('./curated-b1-part5.mjs'),
    import('./curated-b1-part6.mjs'),
    import('./curated-b1-part7.mjs'),
    import('./curated-b1-part8.mjs'),
    import('./curated-b1-supplement.mjs'),
    import('./curated-b1-final60.mjs')
  ]);

  const allCurated = {
    ...p1.b1Part1Curated,
    ...p2.b1Part2Curated,
    ...p3.b1Part3Curated,
    ...p4.b1Part4Curated,
    ...p5.b1Part5Curated,
    ...p6.p6Hadiths || p6.b1Part6Curated,
    ...p7.p7Hadiths || p7.b1Part7Curated,
    ...p8.p8Hadiths || p8.b1Part8Curated,
    ...supp.b1SupplementCurated,
    ...f60.b1Final60Curated
  };

  console.log(`Loaded ${Object.keys(allCurated).length} curated hadiths.`);

  // Load existing book-1.json and 92 chapters
  const origB1 = JSON.parse(fs.readFileSync('data/muslim/book-1.json', 'utf8'));
  const fullChapters = JSON.parse(fs.readFileSync('scratch/full_92_chapters.json', 'utf8'));

  // Build lookup for hadith -> chapter
  const hadithToChapMap = {};
  fullChapters.forEach(c => {
    c.hadithNums.forEach(id => {
      hadithToChapMap[id] = c;
    });
  });

  // Clean helper
  function cleanText(txt) {
    if (!txt) return '';
    return txt
      .replace(/Teaching:\s*"/g, '')
      .replace(/"\s*Teaching:\s*"/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Enrich chapters with concise thematic summary
  const enrichedChapters = fullChapters.map(c => {
    return {
      num: c.num,
      title: c.title,
      arabicTitle: c.arabicTitle,
      hinglishTitle: c.hinglishTitle,
      summaryMessage: `Baab ${c.num} (${c.hinglishTitle}): Imaan, aqeedah aur aamaal-e-saliha ki hifazat aur ta'zeem ka ahem shar'ee dars.`,
      summaryMessageEnglish: `Chapter ${c.num} (${c.title}): Foundational prophetic guidance regarding faith, theological certitude, and righteous actions.`,
      hadithNums: c.hadithNums
    };
  });

  // Assemble all 439 hadiths
  const finalHadiths = [];
  let curatedCount = 0;
  let pristineCount = 0;

  for (let id = 1; id <= 439; id++) {
    const orig = origB1.hadiths.find(h => h.id === id);
    const cur = allCurated[id];
    const chap = hadithToChapMap[id];

    if (!chap) {
      throw new Error(`Hadith ID ${id} has no mapped chapter!`);
    }

    let narrator, narratorEnglish, hinglishText, englishText, summaryMessage, summaryMessageEnglish;

    if (cur) {
      curatedCount++;
      narrator = cur.narrator;
      narratorEnglish = cur.narratorEnglish || orig?.narratorEnglish || "Narrated on authentic authority:";
      hinglishText = cur.hinglishText;
      englishText = cur.englishText;
      summaryMessage = cur.summaryMessage;
      summaryMessageEnglish = cur.summaryMessageEnglish || cur.summaryMessage;
    } else if (orig) {
      pristineCount++;
      narrator = orig.narrator;
      narratorEnglish = orig.narratorEnglish || "Narrated on authentic authority:";
      hinglishText = orig.hinglishText;
      englishText = cleanText(orig.englishText);
      summaryMessage = orig.summaryMessage;
      summaryMessageEnglish = orig.summaryMessageEnglish || orig.summaryMessage;
    } else {
      throw new Error(`Hadith ID ${id} not found in curated or original data!`);
    }

    // Double check clean english
    englishText = cleanText(englishText);

    finalHadiths.push({
      id: id,
      globalNum: id,
      chapterNum: chap.num,
      narrator: narrator,
      narratorEnglish: narratorEnglish,
      arabicText: orig?.arabicText || '',
      hinglishText: hinglishText,
      englishText: englishText,
      summaryMessage: summaryMessage,
      summaryMessageEnglish: summaryMessageEnglish,
      reference: `Sahih Muslim ${id}`,
      inBookRef: `Book 1, Hadith ${id}`
    });
  }

  console.log(`Assembled ${finalHadiths.length} hadiths (Curated: ${curatedCount}, Pristine: ${pristineCount}).`);

  const updatedBook1 = {
    bookNum: 1,
    title: "The Book of Faith",
    arabicTitle: "كتاب الإيمان",
    hinglishTitle: "Imaan Ka Bayan (Faith / Belief)",
    chapters: enrichedChapters,
    hadiths: finalHadiths
  };

  // Write updated book-1.json
  fs.writeFileSync('data/muslim/book-1.json', JSON.stringify(updatedBook1, null, 2), 'utf8');
  console.log('Successfully wrote data/muslim/book-1.json!');

  // Update data/muslim/index.json
  const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
  const book1Entry = indexData.find(b => b.num === 1);
  if (book1Entry) {
    book1Entry.chapterCount = 92;
    book1Entry.hadithCount = 439;
    fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
    console.log('Successfully updated data/muslim/index.json (chapterCount: 92)!');
  } else {
    console.warn('Could not find bookNum 1 in index.json!');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
