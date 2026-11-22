import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));
const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

// Let's print each hadith with its id, narrator, and first 100 chars
const out = src.map(h => `[${h.id}] ${(h.eng || '').slice(0, 110).replace(/\n/g, ' ')}`).join('\n');
fs.writeFileSync('scratch/all_378_eng_lines.txt', out, 'utf8');
console.log('Saved all 378 hadiths summary to scratch/all_378_eng_lines.txt');
