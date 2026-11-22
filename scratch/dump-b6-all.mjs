import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const ara = JSON.parse(fs.readFileSync('scratch/ara_sec6.json', 'utf8'));

// Let's print out all hadiths with their ID, arabicnumber, and first 60 chars of text
for (let id = 1; id <= 378; id++) {
  const h = src.find(x => x.id === id);
  const a = ara.hadiths.find(x => x.reference?.hadith === id);
  const araNum = a ? a.arabicnumber : 'N/A';
  const eng = (h.eng || '').slice(0, 70).replace(/\n/g, ' ');
  console.log(`[${id}] (${araNum}) ${eng}`);
}
