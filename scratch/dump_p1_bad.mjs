import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

const ids = [
  6, 7, 11, 12, 14, 15, 18, 20, 23,
  24, 26, 29, 32, 37, 38, 39, 41, 42,
  43, 44, 45, 46, 47, 49, 50, 51, 52,
  53, 54, 55
];

ids.forEach(id => {
  const item = cw.find(x => x.id === id);
  const uh = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`=== ID ${id} ===`);
  console.log('Eng:', item?.english?.slice(0, 160));
  console.log('Urd:', uh?.text?.slice(0, 160));
});
