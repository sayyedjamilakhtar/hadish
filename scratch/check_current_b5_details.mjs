import fs from 'fs';

const currentB5 = JSON.parse(fs.readFileSync('data/muslim/book-5.json', 'utf8'));
console.log('Current book-5.json hadiths count:', currentB5.hadiths.length);

for (let i = 0; i < 5; i++) {
  const h = currentB5.hadiths[i];
  console.log(`[${h.id}] globalNum: ${h.globalNum}, ref: ${h.reference}, inBook: ${h.inBookRef}`);
  console.log('Eng:', (h.englishText || '').slice(0, 80));
  console.log('Ara:', (h.arabicText || '').slice(0, 50));
  console.log('---');
}

console.log('Last 3 hadiths:');
for (let i = currentB5.hadiths.length - 3; i < currentB5.hadiths.length; i++) {
  const h = currentB5.hadiths[i];
  console.log(`[${h.id}] globalNum: ${h.globalNum}, ref: ${h.reference}, inBook: ${h.inBookRef}`);
  console.log('Eng:', (h.englishText || '').slice(0, 80));
  console.log('---');
}
