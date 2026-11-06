import fs from 'fs';

const p = fs.readFileSync('app/bukhari/[bookNum]/page.tsx', 'utf8');
console.log(p.slice(0, 1500));
