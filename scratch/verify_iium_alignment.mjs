import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const sec4 = JSON.parse(fs.readFileSync('scratch/eng_sec4.json', 'utf8'));

// Extract each hadith from IIUM: number and text snippet
const iiumHadiths = [];
const matches = [...html.matchAll(/Book 4, Number (\d+):[\s\S]*?<blockquote>[\s\S]*?<p>([\s\S]*?)<\/blockquote>/gi)];
for (const m of matches) {
  const num = parseInt(m[1], 10);
  if (num <= 1055) {
    const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    iiumHadiths.push({ num, text });
  }
}

console.log('Total IIUM hadiths <= 1055:', iiumHadiths.length);
console.log('Total eng_sec4 hadiths:', sec4.hadiths.length);

// Compare index i of iiumHadiths with index i of sec4
let matchCount = 0;
for (let i = 0; i < Math.min(iiumHadiths.length, sec4.hadiths.length); i++) {
  const iium = iiumHadiths[i];
  const eng = sec4.hadiths[i];
  // check first 20 characters
  const iSnippet = iium.text.toLowerCase().replace(/[^a-z]/g, '').slice(0, 25);
  const eSnippet = eng.text.toLowerCase().replace(/[^a-z]/g, '').slice(0, 25);
  const isMatch = (iSnippet.length > 10 && eSnippet.length > 10 && (iSnippet.includes(eSnippet.slice(0, 15)) || eSnippet.includes(iSnippet.slice(0, 15))));
  if (isMatch) {
    matchCount++;
  } else {
    if (matchCount < 20 || i < 20 || i > 310) {
      console.log(`Mismatch at index ${i}: IIUM ${iium.num} vs sec4 ${eng.hadithnumber} (ref ${eng.reference.hadith})`);
      console.log(`  IIUM: ${iium.text.slice(0, 60)}`);
      console.log(`  SEC4: ${eng.text.slice(0, 60)}`);
    }
  }
}

console.log(`Matched ${matchCount} out of ${iiumHadiths.length}`);
