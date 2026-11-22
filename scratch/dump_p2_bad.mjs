import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

const ids = [
  56, 57, 63, 64, 65, 66, 68,
  70, 71, 80, 81, 83, 84, 86,
  90, 91, 94, 101, 102, 105, 106,
  107, 108, 109, 110
];

ids.forEach(id => {
  const item = cw.find(x => x.id === id);
  const uh = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`=== ID ${id} ===`);
  console.log('Eng:', item?.english?.slice(0, 160));
  console.log('Urd:', uh?.text?.slice(0, 160));
});
