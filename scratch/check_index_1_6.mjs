import fs from 'fs';

const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
console.log('Books 1 to 6:', idx.slice(1, 8));
