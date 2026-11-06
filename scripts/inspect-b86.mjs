import fs from 'fs';

const b = JSON.parse(fs.readFileSync('data/bukhari/book-86.json', 'utf8'));

console.log('Book 86 metadata:');
console.log('Title:', b.title);
console.log('Arabic Title:', b.arabicTitle);
console.log('Hinglish Title:', b.hinglishTitle);
console.log('Total Chapters:', b.chapters?.length);
console.log('Total Hadiths:', b.hadiths?.length);

console.log('\nFirst 5 chapters:');
b.chapters?.slice(0, 5).forEach(c => console.log(c.num, c.title, c.arabicTitle));

console.log('\nChapters with intro:');
b.chapters?.filter(c => c.introArabic || c.introEnglish).forEach(c => {
  console.log(`Ch ${c.num}:`, c.introEnglish?.slice(0, 80));
});

console.log('\nFirst 3 hadiths:');
b.hadiths?.slice(0, 3).forEach(h => {
  console.log(`Hadith ${h.id}:`, h.narratorEnglish, '|', h.englishText?.slice(0, 100));
});

// Check blank narrators
let blankNarrators = [];
b.hadiths?.forEach(h => {
  if (!h.narrator || h.narrator.trim() === '' || h.narrator.trim() === 'Riwayat hai:' || h.narrator.trim() === 'Riwayat hai:  se:') {
    blankNarrators.push({ id: h.id, narratorEnglish: h.narratorEnglish, text: h.englishText?.slice(0, 80) });
  }
});
console.log('\nBlank narrators count:', blankNarrators.length);
if (blankNarrators.length > 0) {
  console.log('Blank narrators:', blankNarrators);
}

