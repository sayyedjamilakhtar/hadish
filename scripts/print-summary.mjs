import fs from 'fs';

const s = JSON.parse(fs.readFileSync('scripts/b13-summary.json', 'utf8'));
s.forEach((h, i) => console.log(`${i+1}. H${h.globalNum} (Ch ${h.chapterNum}): ${h.narrator} | ${h.hinglishSnippet.slice(0, 60)}...`));

