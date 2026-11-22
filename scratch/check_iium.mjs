import fs from 'fs';

const html = fs.readFileSync('scratch/iium_muslim_4.html', 'utf8');
const links = [...html.matchAll(/href="([^"]+)"/gi)].map(m => m[1]);
console.log('Unique links in page:', [...new Set(links)]);

const hadithMatches = [...html.matchAll(/Book 4, Number (\d+)/gi)].map(m => parseInt(m[1], 10));
console.log('Total hadiths in file 1:', hadithMatches.length);
console.log('Min hadith in file 1:', Math.min(...hadithMatches), 'Max hadith:', Math.max(...hadithMatches));
