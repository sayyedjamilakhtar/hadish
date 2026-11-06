import fs from 'fs';

const p = fs.readFileSync('lib/data.ts', 'utf8');
console.log(p);
