import fs from 'fs';

let lines = fs.readFileSync('scripts/generate-b76-part1.mjs', 'utf8').split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("fs.writeFileSync('scripts/b76-data-part1.mjs'")) {
    lines[i] = "fs.writeFileSync('scripts/b76-data-part1.mjs', 'export const b76Part1 = ' + JSON.stringify(b76Part1Hadiths, null, 2) + ';\\n', 'utf8');";
  }
}
fs.writeFileSync('scripts/generate-b76-part1.mjs', lines.join('\n'), 'utf8');
console.log('Fixed generate-b76-part1.mjs');
