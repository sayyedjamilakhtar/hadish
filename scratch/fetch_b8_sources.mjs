import fs from 'fs';
import https from 'https';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const opts = {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    };
    https.get(url, opts, (res) => {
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
  console.log('Fetching Book 8 sources...');

  try {
    const sunnahHtml = await fetchUrl('https://sunnah.com/muslim/8');
    fs.writeFileSync('scratch/sunnah_muslim_8.html', sunnahHtml, 'utf8');
    console.log('Saved scratch/sunnah_muslim_8.html, length:', sunnahHtml.length);
  } catch (e) {
    console.error('Error fetching sunnah.com/muslim/8:', e.message);
  }

  try {
    const engSec8 = await fetchUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/sections/8.json');
    fs.writeFileSync('scratch/eng_sec8.json', engSec8, 'utf8');
    console.log('Saved scratch/eng_sec8.json, length:', engSec8.length);
  } catch (e) {
    console.error('Error fetching engSec8:', e.message);
  }

  try {
    const araSec8 = await fetchUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim/sections/8.json');
    fs.writeFileSync('scratch/ara_sec8.json', araSec8, 'utf8');
    console.log('Saved scratch/ara_sec8.json, length:', araSec8.length);
  } catch (e) {
    console.error('Error fetching araSec8:', e.message);
  }

  try {
    const abBook8 = await fetchUrl('https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/db/by_chapter/the_9_books/muslim/8.json');
    fs.writeFileSync('scratch/ahmedbaset_book8.json', abBook8, 'utf8');
    console.log('Saved scratch/ahmedbaset_book8.json, length:', abBook8.length);
  } catch (e) {
    console.error('Error fetching abBook8:', e.message);
  }

  console.log('All fetch attempts completed.');
}

main();
