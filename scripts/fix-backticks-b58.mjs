import fs from 'fs';

let s = fs.readFileSync('scripts/b58-data.mjs', 'utf8');
s = s.replace(/`([A-Za-z])/g, "'$1");
fs.writeFileSync('scripts/b58-data.mjs', s, 'utf8');
console.log('Fixed b58-data.mjs backticks!');

