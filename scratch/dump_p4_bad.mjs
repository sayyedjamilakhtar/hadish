import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

const ids = [
  167, 168, 169, 171, 173, 174, 175,
  176, 178, 179, 180, 182, 183, 184,
  185, 186, 187, 188, 189, 190, 193,
  197, 198, 199, 206, 208, 210, 211,
  212, 213, 214, 215, 216, 217, 218
];

ids.forEach(id => {
  const item = cw.find(x => x.id === id);
  const uh = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`=== ID ${id} ===`);
  console.log('Eng:', item?.english?.slice(0, 160));
  console.log('Urd:', uh?.text?.slice(0, 160));
});
