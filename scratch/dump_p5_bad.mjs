import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));
const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

const ids = [
  221, 222, 225, 226, 228, 229, 230,
  231, 232, 233, 234, 236, 237, 240,
  242, 243, 244, 245, 247, 250, 255,
  256, 257, 260, 261, 262, 263, 264,
  265, 266, 267, 268, 269, 270, 271,
  272, 274, 275
];

ids.forEach(id => {
  const item = cw.find(x => x.id === id);
  const uh = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`=== ID ${id} ===`);
  console.log('Eng:', item?.english?.slice(0, 160));
  console.log('Urd:', uh?.text?.slice(0, 160));
});
