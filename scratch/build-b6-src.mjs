import fs from 'fs';

const eng = JSON.parse(fs.readFileSync('scratch/eng_sec6.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));
const b6 = JSON.parse(fs.readFileSync('data/muslim/book-6.json', 'utf8'));

console.log('Book 5 endHadith was 1562.');
console.log('Book 6 start should be 1563 or 1570.');
console.log('eng[0].hadithnumber:', eng.hadiths[0].hadithnumber);
console.log('b6.hadiths[0].reference:', b6.hadiths[0].reference);
console.log('b6.hadiths[0].inBookRef:', b6.hadiths[0].inBookRef);

// Let's check how many hadiths in b6.hadiths
console.log('b6.hadiths.length:', b6.hadiths.length);

// Let's map all 378 hadiths with authentic Arabic, English, and Urdu!
const allHadiths = [];
for (let id = 1; id <= 378; id++) {
  const existing = b6.hadiths.find(h => h.id === id);
  const engMatch = eng.hadiths.find(h => h.reference?.hadith === id);
  const araMatch = ara.hadiths.find(h => h.reference?.hadith === id);
  
  let hadithnumber = engMatch?.hadithnumber || existing?.globalNum;
  const urdMatch = urd.hadiths.find(h => h.hadithnumber === hadithnumber);

  allHadiths.push({
    id,
    hadithnumber: hadithnumber || (1569 + id),
    eng: engMatch?.text || existing?.englishText?.replace(/<[^>]+>/g, ' ').trim(),
    ara: araMatch?.text || existing?.arabicText,
    urd: urdMatch?.text || null
  });
}

console.log(`Mapped ${allHadiths.length} hadiths.`);
let missingEng = allHadiths.filter(h => !h.eng);
let missingAra = allHadiths.filter(h => !h.ara);
let missingUrd = allHadiths.filter(h => !h.urd);

console.log('Missing eng:', missingEng.length);
console.log('Missing ara:', missingAra.length);
console.log('Missing urd:', missingUrd.length);

fs.writeFileSync('scratch/b6_all_src.json', JSON.stringify(allHadiths, null, 2), 'utf8');
console.log('Wrote scratch/b6_all_src.json successfully!');
