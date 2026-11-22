import fs from 'fs';

const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b7Entry = idx.find(b => b.num === 7);
console.log('Book 7 in index.json:', b7Entry);

if (fs.existsSync('data/muslim/book-7.json')) {
  const b7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));
  console.log('book-7.json keys:', Object.keys(b7));
  console.log('bookNum:', b7.bookNum);
  console.log('title:', b7.title);
  console.log('arabicTitle:', b7.arabicTitle);
  console.log('hinglishTitle:', b7.hinglishTitle);
  console.log('chapters length:', b7.chapters?.length);
  console.log('hadiths length:', b7.hadiths?.length);
  if (b7.hadiths?.length > 0) {
    console.log('sample hadith 0:', {
      id: b7.hadiths[0].id,
      globalNum: b7.hadiths[0].globalNum,
      chapterNum: b7.hadiths[0].chapterNum,
      engPreview: (b7.hadiths[0].englishText || '').slice(0, 100),
      hinPreview: (b7.hadiths[0].hinglishText || '').slice(0, 100)
    });
  }
} else {
  console.log('data/muslim/book-7.json does not exist!');
}
