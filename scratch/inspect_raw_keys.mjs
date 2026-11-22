import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scratch/ahmedbaset_book6.json', 'utf8'));
console.log('Keys of raw:', Object.keys(raw));
if (raw.hadiths) {
  console.log('hadiths count:', raw.hadiths.length);
  console.log('sample hadith keys:', Object.keys(raw.hadiths[0]));
  console.log('hadith 68:', raw.hadiths[68]);
}
