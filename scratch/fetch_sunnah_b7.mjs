import https from 'https';
import fs from 'fs';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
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
  console.log('Fetching sunnah.com/muslim/7...');
  try {
    const html = await fetchUrl('https://sunnah.com/muslim/7');
    fs.writeFileSync('scratch/sunnah_muslim_7.html', html, 'utf8');
    console.log('Saved scratch/sunnah_muslim_7.html, length:', html.length);
  } catch (e) {
    console.error('Error fetching sunnah.com/muslim/7:', e.message);
  }
}

main();
