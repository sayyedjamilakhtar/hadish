import fs from 'fs';

async function main() {
  console.log('Building authentic Book 3 (The Book of Menstruation)...');

  // 1. Load curated modules
  const [p1, p2, p3, p4] = await Promise.all([
    import('./curated-b3-part1.mjs'),
    import('./curated-b3-part2.mjs'),
    import('./curated-b3-part3.mjs'),
    import('./curated-b3-part4.mjs')
  ]);

  const allCurated = {
    ...p1.b3Part1Curated,
    ...p2.b3Part2Curated,
    ...p3.b3Part3Curated,
    ...p4.b3Part4Curated
  };

  console.log(`Loaded ${Object.keys(allCurated).length} curated hadiths.`);

  // 2. Load 32 chapters
  const rawChapters = JSON.parse(fs.readFileSync('scratch/book3_32_chapters.json', 'utf8'));

  // 3. Enrich chapters with concise thematic summary
  const enrichedChapters = rawChapters.map(c => {
    return {
      num: c.num,
      title: c.title,
      arabicTitle: c.arabicTitle,
      hinglishTitle: c.hinglishTitle,
      summaryMessage: `Baab ${c.num} (${c.hinglishTitle}): Haiz, janabat aur taharat ke shar'ee ahkaam ka mustanad nabawi dars.`,
      summaryMessageEnglish: `Chapter ${c.num} (${c.title}): Authoritative prophetic guidance on menstruation, major impurity, and ritual purification.`,
      hadithNums: c.hadithNums
    };
  });

  // 4. Load raw source data (Arabic matn & hadithnumbers)
  const allSrc = JSON.parse(fs.readFileSync('scratch/b3_all_src.json', 'utf8'));

  // Build lookup hadithId -> chapterNum
  const hadithToChapMap = {};
  for (const c of enrichedChapters) {
    for (const hId of c.hadithNums) {
      hadithToChapMap[hId] = c.num;
    }
  }

  // 5. Assemble all 157 hadiths
  const finalHadiths = [];
  for (let id = 1; id <= 157; id++) {
    const cur = allCurated[id];
    const src = allSrc.find(x => x.id === id);

    if (!cur) {
      throw new Error(`Missing curated data for Hadith ID ${id}`);
    }
    if (!src) {
      throw new Error(`Missing source data for Hadith ID ${id}`);
    }

    const chapNum = hadithToChapMap[id];
    if (!chapNum) {
      throw new Error(`Hadith ID ${id} is not mapped to any chapter!`);
    }

    finalHadiths.push({
      id: id,
      globalNum: src.hadithnumber,
      chapterNum: chapNum,
      narrator: cur.narrator,
      narratorEnglish: cur.narratorEnglish,
      arabicText: src.ara,
      hinglishText: cur.hinglishText,
      englishText: cur.englishText,
      summaryMessage: cur.summaryMessage,
      summaryMessageEnglish: cur.summaryMessageEnglish,
      reference: `Sahih Muslim ${src.hadithnumber}`,
      inBookRef: `Book 3, Hadith ${id}`
    });
  }

  const finalBook3 = {
    bookNum: 3,
    title: "The Book of Menstruation",
    arabicTitle: "كتاب الحيض",
    hinglishTitle: "Kitab Al-Haid (Haiz Aur Taharat Ke Shar'ee Ehkaam)",
    chapters: enrichedChapters,
    hadiths: finalHadiths
  };

  // 6. Save to data/muslim/book-3.json
  fs.writeFileSync('data/muslim/book-3.json', JSON.stringify(finalBook3, null, 2), 'utf8');
  console.log(`Successfully wrote data/muslim/book-3.json with ${finalHadiths.length} hadiths and ${enrichedChapters.length} chapters.`);

  // 7. Update data/muslim/index.json
  const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
  if (indexData[3] && indexData[3].num === 3) {
    indexData[3].chapterCount = 32;
    indexData[3].hadithCount = 157;
    indexData[3].hinglishTitle = "Haiz (Menstruation) Aur Taharat Ke Shar'ee Ahkaam";
    fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
    console.log('Successfully updated data/muslim/index.json entry for Book 3 (chapterCount: 32).');
  } else {
    console.warn('Could not locate Book 3 at index 3 in index.json!');
  }
}

main().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});
