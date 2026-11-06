import fs from 'fs';

const b94 = JSON.parse(fs.readFileSync('data/bukhari/book-94.json', 'utf8'));
console.log('Book 94: title="' + b94.title + '" | arabic="' + b94.arabicTitle + '"');
console.log('Book 94 chapters count:', b94.chapters?.length);
b94.chapters?.forEach(c => console.log(c.num, c.title));
console.log('Book 94 hadiths count:', b94.hadiths?.length);
b94.hadiths?.forEach((h, i) => console.log(i, h.id, h.chapterNum, (h.englishText || h.text || '').slice(0, 60)));
