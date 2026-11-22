import fs from 'fs';

const urd = JSON.parse(fs.readFileSync('data/raw/urd-muslim.json', 'utf8'));

[1, 2, 6, 7, 11, 12, 21, 51, 101, 201, 301, 401, 439].forEach(id => {
  const h = urd.hadiths.find(x => x.reference && x.reference.book === 1 && x.reference.hadith === id);
  console.log(`[ID ${id}] Urdu:`, h ? h.text.slice(0, 140) : 'none');
});
