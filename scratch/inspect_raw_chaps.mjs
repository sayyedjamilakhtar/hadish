import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scratch/ahmedbaset_book6.json', 'utf8'));
console.log('raw.chapter:', typeof raw.chapter, Array.isArray(raw.chapter), raw.chapter);
