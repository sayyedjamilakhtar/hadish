import fs from 'fs';
import https from 'https';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${url}`));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  console.log('Fetching Book 7 sources from jsdelivr CDN...');
  
  try {
    const engSec7 = await fetchUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/sections/7.json');
    fs.writeFileSync('scratch/eng_sec7.json', engSec7);
    console.log('Saved scratch/eng_sec7.json, length:', engSec7.length);
  } catch (e) {
    console.error('Error fetching engSec7:', e.message);
  }

  try {
    const araSec7 = await fetchUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim/sections/7.json');
    fs.writeFileSync('scratch/ara_sec7.json', araSec7);
    console.log('Saved scratch/ara_sec7.json, length:', araSec7.length);
  } catch (e) {
    console.error('Error fetching araSec7:', e.message);
  }

  // Also check existing data/muslim/book-7.json
  const existingB7 = JSON.parse(fs.readFileSync('data/muslim/book-7.json', 'utf8'));
  console.log('Existing Book 7 hadiths count:', existingB7.hadiths ? existingB7.hadiths.length : 0);
  console.log('Existing Book 7 chapters count:', existingB7.chapters ? existingB7.chapters.length : 0);
}

main();
