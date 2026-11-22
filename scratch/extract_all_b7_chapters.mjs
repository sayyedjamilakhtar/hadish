import fs from 'fs';

let html = fs.readFileSync('scratch/sunnah_muslim_7.html', 'utf8');

// Let's find snippets around 'arabicchapter'
const idx = html.indexOf('arabicchapter');
console.log('Snippet around arabicchapter:');
console.log(html.substring(idx - 100, idx + 400));

// Let's search for english chapter class
const engIdx = html.indexOf('englishchapter');
console.log('Snippet around englishchapter:');
if (engIdx !== -1) {
  console.log(html.substring(engIdx - 100, engIdx + 400));
} else {
  console.log('englishchapter not found directly, looking for chapter title in english...');
}
