import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));

const testIds = [ 60, 92, 187, 190, 200, 262 ];
for (const id of testIds) {
  const h = currentB5.hadiths.find(x => x.id === id);
  console.log(`ID ${id}: ref=${h?.reference}, inBook=${h?.inBookRef}`);
  console.log('Eng:', (h?.englishText || '').slice(0, 100));
}
