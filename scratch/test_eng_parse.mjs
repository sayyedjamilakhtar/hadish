import fs from 'fs';

const html = fs.readFileSync('scratch/sunnah_muslim_8.html', 'utf8');

// Match hadith containers
const hadithBlocks = html.split('<div class="actualHadithContainer hadith_container_muslim"');
console.log('Blocks count:', hadithBlocks.length);

const parsed = [];
for (let i = 1; i < hadithBlocks.length; i++) {
  const block = hadithBlocks[i];
  
  // English hadith full is between <div class="english_hadith_full"> and <div class="arabic_hadith_full
  const engIdx = block.indexOf('class="english_hadith_full">');
  const araIdx = block.indexOf('class="arabic_hadith_full');
  
  let engText = '';
  if (engIdx !== -1 && araIdx !== -1 && araIdx > engIdx) {
    let rawEng = block.substring(engIdx + 'class="english_hadith_full">'.length, araIdx);
    // Strip trailing container closing divs
    rawEng = rawEng.replace(/<div class=clear><\/div>\s*<\/div>\s*<\/div>\s*$/, '');
    engText = rawEng.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // Arabic hadith full is between class="arabic_hadith_full arabic"> and <div class="bottomItems"> or <div class="hadith_reference
  const araStart = block.indexOf('class="arabic_hadith_full arabic">');
  let araText = '';
  if (araStart !== -1) {
    let rawAra = block.substring(araStart + 'class="arabic_hadith_full arabic">'.length);
    const endAra = rawAra.indexOf('</div>');
    if (endAra !== -1) {
      araText = rawAra.substring(0, endAra).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    }
  }

  parsed.push({
    id: i,
    engText,
    araText
  });
}

console.log('Parsed hadiths:', parsed.length);
console.log('--- Hadith 23 ---');
console.log(parsed[22].engText);
console.log('--- Hadith 24 ---');
console.log(parsed[23].engText);

// Also let's inspect all 24 hadiths lengths
parsed.forEach(h => {
  console.log(`Hadith ${h.id}: engLen=${h.engText.length}, araLen=${h.araText.length}`);
});
