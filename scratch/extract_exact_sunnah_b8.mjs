import fs from 'fs';

function extractExactSunnahHadiths(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const blocks = html.split('<div class="actualHadithContainer hadith_container_muslim"');
  const results = [];

  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i];
    
    // In-book reference
    const inBookMatch = block.match(/In-book reference\s*:\s*Book\s*(\d+),\s*Hadith\s*(\d+)/i);
    const id = inBookMatch ? parseInt(inBookMatch[2], 10) : i;

    // Sticky ref
    const refMatch = block.match(/<div class="hadith_reference_sticky">\s*(.*?)\s*<\/div>/);
    const stickyRef = refMatch ? refMatch[1].trim() : '';

    // English text: from <div class="english_hadith_full"> to <div class="arabic_hadith_full
    const engStart = block.indexOf('<div class="english_hadith_full">');
    const araStart = block.indexOf('<div class="arabic_hadith_full');
    
    let englishText = '';
    if (engStart !== -1 && araStart !== -1 && araStart > engStart) {
      let rawEng = block.substring(engStart + '<div class="english_hadith_full">'.length, araStart);
      englishText = rawEng
        .replace(/<[^>]+>/g, ' ')
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
    }

    // Arabic text: from class="arabic_hadith_full arabic"> to closing </div>
    let arabicText = '';
    const araTag = 'class="arabic_hadith_full arabic">';
    const aIdx = block.indexOf(araTag);
    if (aIdx !== -1) {
      const rawAfterAra = block.substring(aIdx + araTag.length);
      const endDiv = rawAfterAra.indexOf('</div>');
      if (endDiv !== -1) {
        arabicText = rawAfterAra.substring(0, endDiv)
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      }
    }

    results.push({
      id,
      stickyRef,
      englishText,
      arabicText
    });
  }

  return results;
}

const b8Exact = extractExactSunnahHadiths('scratch/sunnah_muslim_8.html');
console.log('Extracted exact hadiths count:', b8Exact.length);
console.log('\n--- Sample Hadith 23 ---');
console.log(b8Exact[22].englishText);
console.log('\n--- Sample Hadith 24 ---');
console.log(b8Exact[23].englishText);

// Save to scratch
fs.writeFileSync('scratch/b8_exact_sunnah_hadiths.json', JSON.stringify(b8Exact, null, 2), 'utf8');
console.log('\nSaved scratch/b8_exact_sunnah_hadiths.json');
