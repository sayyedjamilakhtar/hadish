import fs from 'fs';

let html = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

// Find classes in HTML
const classes = new Set();
const matches = html.matchAll(/class="([^"]+)"/g);
for (const m of matches) {
  m[1].split(/\s+/).forEach(c => classes.add(c));
}
console.log('Found classes:', [...classes].filter(c => c.toLowerCase().includes('chap') || c.toLowerCase().includes('hadith') || c.toLowerCase().includes('text')));

// Look for some strings like "Chapter" or "باب"
const babMatches = [...html.matchAll(/(باب[^<]{3,80})/g)];
console.log('Bab matches sample:', babMatches.slice(0, 10).map(m => m[1]));

// Look for hadith numbers like 7/ or 844 or 1951
console.log('Matches with 1951:', [...html.matchAll(/.{0,50}1951.{0,50}/g)].slice(0, 3).map(m => m[0]));
