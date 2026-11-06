import fs from 'fs';

for (let i = 50; i <= 94; i++) {
  const b = JSON.parse(fs.readFileSync(`data/bukhari/book-${i}.json`, 'utf8'));
  console.log(`Book ${i}: fileTitle="${b.title}" | fileAr="${b.arabicTitle}" | ch1="${b.chapters?.[0]?.title}" | hadithCount=${b.hadiths?.length}`);
}
