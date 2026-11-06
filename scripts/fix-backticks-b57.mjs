import fs from 'fs';

const files = [
  'scripts/b57-data-part1.mjs',
  'scripts/b57-data-part2.mjs'
];

files.forEach(f => {
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/`([A-Za-z])/g, "'$1");
  fs.writeFileSync(f, s, 'utf8');
});

console.log('Fixed backticks for Book 57 parts successfully!');

