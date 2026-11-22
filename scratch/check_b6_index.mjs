import fs from 'fs';

const idx = JSON.parse(fs.readFileSync('data/muslim/index.json', 'utf8'));
const b6 = idx.books.find(b => b.bookNum === 6 || b.id === 6);
console.log('Book 6 index entry:', b6);
