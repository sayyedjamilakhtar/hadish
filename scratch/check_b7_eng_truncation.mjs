import fs from 'fs';

const b7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));
const html7 = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

// Parse html7 using the robust block method
const hadithBlocks = html7.split('<div class="actualHadithContainer hadith_container_muslim"');
console.log('Book 7 blocks count:', hadithBlocks.length);

const discrepancies = [];
for (let i = 1; i < hadithBlocks.length; i++) {
  const block = hadithBlocks[i];
  const engIdx = block.indexOf('class="english_hadith_full">');
  const araIdx = block.indexOf('class="arabic_hadith_full');
  
  if (engIdx !== -1 && araIdx !== -1 && araIdx > engIdx) {
    let rawEng = block.substring(engIdx + 'class="english_hadith_full">'.length, araIdx);
    const fullSunnahEng = rawEng.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const currentEng = b7.hadiths[i - 1]?.englishText || '';

    // Check if current is significantly shorter than fullSunnahEng
    if (fullSunnahEng.length - currentEng.length > 30) {
      discrepancies.push({
        id: i,
        sunnahLen: fullSunnahEng.length,
        currentLen: currentEng.length,
        sunnahSnippet: fullSunnahEng.substring(0, 100),
        currentSnippet: currentEng.substring(0, 100)
      });
    }
  }
}

console.log('Book 7 discrepancies found:', discrepancies.length);
discrepancies.forEach(d => {
  console.log(`Hadith ${d.id}: sunnahLen=${d.sunnahLen}, currentLen=${d.currentLen}`);
  console.log(`   Sunnah: ${d.sunnahSnippet}...`);
  console.log(`   Current: ${d.currentSnippet}...`);
});
