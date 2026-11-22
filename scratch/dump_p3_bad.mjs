import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

const ids = [
  125, 126, 127, 131, 132,
  137, 140, 143, 147, 148,
  149, 150, 153, 155, 156,
  158, 159, 160, 161, 163,
  164, 165
];

ids.forEach(id => {
  const item = cw.find(x => x.id === id);
  const uh = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`=== ID ${id} ===`);
  console.log('Eng:', item?.english?.slice(0, 160));
  console.log('Urd:', uh?.text?.slice(0, 160));
});
