import fs from 'fs';

const ab = JSON.parse(fs.readFileSync('scratch/ahmedbaset_book8.json', 'utf8'));
console.log('ab keys:', Object.keys(ab));
if (ab.hadiths) {
  console.log('ab.hadiths length:', ab.hadiths.length);
  console.log('First ab hadith:', ab.hadiths[0]);
  console.log('Last ab hadith:', ab.hadiths[ab.hadiths.length - 1]);
}

const html = fs.readFileSync('scratch/sunnah_muslim_8.html', 'utf8');
console.log('HTML length:', html.length);
const chMatches = [...html.matchAll(/<div class=englishchapter>([\s\S]*?)<\/div>/g)];
console.log('HTML chapters found:', chMatches.length);
chMatches.forEach((m, idx) => {
  console.log(`Ch ${idx + 1}: ${m[1].replace(/^Chapter:\s*/i, '').trim()}`);
});

const hadithMatches = [...html.matchAll(/<div class="actualHadithContainer hadith_container_muslim"/g)];
console.log('HTML hadith containers found:', hadithMatches.length);
