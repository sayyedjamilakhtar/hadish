import fs from 'fs';

async function main() {
  console.log('Building authentic Book 4 (The Book of Prayers / Kitab As-Salat)...');

  // 1. Load all 5 curated parts
  const [p1, p2, p3, p4, p5] = await Promise.all([
    import('./curated-b4-part1.mjs'),
    import('./curated-b4-part2.mjs'),
    import('./curated-b4-part3.mjs'),
    import('./curated-b4-part4.mjs'),
    import('./curated-b4-part5.mjs')
  ]);

  const allCurated = {
    ...p1.b4Part1Curated,
    ...p2.b4Part2Curated,
    ...p3.b4Part3Curated,
    ...p4.b4Part4Curated,
    ...p5.b4Part5Curated
  };

  const curatedCount = Object.keys(allCurated).length;
  console.log(`Loaded ${curatedCount} curated hadiths.`);
  if (curatedCount !== 321) {
    throw new Error(`Expected exactly 321 curated hadiths, but got ${curatedCount}!`);
  }

  // 2. Load 43 chapters
  const rawChapters = JSON.parse(fs.readFileSync('scratch/book4_43_chapters.json', 'utf8'));

  // 3. Enrich chapters with concise thematic summary
  const enrichedChapters = rawChapters.map(c => {
    return {
      num: c.num,
      title: c.title,
      arabicTitle: c.arabicTitle,
      hinglishTitle: c.hinglishTitle,
      summaryMessage: `Baab ${c.num} (${c.hinglishTitle}): Namaz, azaan, ruku, sujud aur sunnat arkaan ka mustanad nabawi dars.`,
      summaryMessageEnglish: `Chapter ${c.num} (${c.title}): Authoritative prophetic teachings on prayer, adhan, bowing, prostration, and Sunnah protocols.`,
      hadithNums: c.hadithNums
    };
  });

  // 4. Load raw source data
  const allSrc = JSON.parse(fs.readFileSync('scratch/b4_all_src.json', 'utf8'));

  // Build lookup hadithId -> chapterNum
  const hadithToChapMap = {};
  for (const c of enrichedChapters) {
    for (const hNum of c.hadithNums) {
      hadithToChapMap[hNum] = c.num;
    }
  }

  // 5. Build final 321 hadith records
  const finalHadiths = [];
  for (let id = 1; id <= 321; id++) {
    const src = allSrc.find(x => x.id === id);
    if (!src) {
      throw new Error(`Missing source data for hadith ID ${id}`);
    }

    const cur = allCurated[id];
    if (!cur) {
      throw new Error(`Missing curated data for hadith ID ${id}`);
    }

    const chapNum = hadithToChapMap[id] || src.chapterNum;
    const globalNum = src.hadithnumber;

    finalHadiths.push({
      id: id,
      globalNum: globalNum,
      chapterNum: chapNum,
      narrator: cur.narrator,
      narratorEnglish: cur.narratorEnglish,
      arabicText: src.ara.trim(),
      hinglishText: cur.hinglishText.trim(),
      englishText: cur.englishText.trim(),
      summaryMessage: cur.summaryMessage.trim(),
      summaryMessageEnglish: cur.summaryMessageEnglish.trim(),
      reference: `Sahih Muslim ${globalNum}`,
      inBookRef: `Book 4, Hadith ${id}`
    });
  }

  const finalBook4 = {
    bookNum: 4,
    title: "The Book of Prayers",
    arabicTitle: "كتاب الصلاة",
    hinglishTitle: "Kitab As-Salat (Namaz Ke Ahkaam, Azaan, Qira'at Aur Sunnat Tareeqa)",
    chapters: enrichedChapters,
    hadiths: finalHadiths
  };

  // 6. Save to data/muslim/book-4.json
  fs.writeFileSync('data/muslim/book-4.json', JSON.stringify(finalBook4, null, 2), 'utf8');
  console.log(`Successfully wrote data/muslim/book-4.json with ${finalHadiths.length} hadiths and ${enrichedChapters.length} chapters.`);

  // 7. Update data/muslim/index.json
  const indexData = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
  const b4Idx = indexData.findIndex(b => b.num === 4);
  if (b4Idx !== -1) {
    indexData[b4Idx].chapterCount = 43;
    indexData[b4Idx].hadithCount = 321;
    indexData[b4Idx].startHadith = 837;
    indexData[b4Idx].endHadith = 1160;
    indexData[b4Idx].hinglishTitle = "Namaz (Salah) Ke Ahkaam, Azaan, Qira'at Aur Sunnat Tareeqa";
    fs.writeFileSync('data/muslim/index.json', JSON.stringify(indexData, null, 2), 'utf8');
    console.log('Successfully updated data/muslim/index.json entry for Book 4 (chapterCount: 43, hadithCount: 321).');
  } else {
    console.warn('Could not locate Book 4 in index.json!');
  }
}

main().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});
