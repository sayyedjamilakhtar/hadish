import fs from 'fs';

const b5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
console.log('Keys of book-5:', Object.keys(b5));
console.log('book-5 metadata:', {
  id: b5.id,
  name: b5.name,
  arabicName: b5.arabicName,
  hinglishName: b5.hinglishName,
  totalHadith: b5.totalHadith,
  totalChapters: b5.totalChapters,
  chaptersLength: b5.chapters?.length,
  hadithsLength: b5.hadiths?.length
});
console.log('sample chapter 0:', b5.chapters[0]);
console.log('sample hadith 0:', b5.hadiths[0]);
