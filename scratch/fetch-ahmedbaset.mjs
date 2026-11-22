import https from 'https';
import fs from 'fs';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        console.log(`Status for ${url}: ${res.statusCode}`);
        resolve(null);
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  const chaps = await fetchUrl('https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/db/chapters/muslim.json');
  if (chaps) {
    fs.writeFileSync('scratch/ahmedbaset_muslim_chaps.json', chaps, 'utf8');
    console.log('Saved scratch/ahmedbaset_muslim_chaps.json, size:', chaps.length);
  } else {
    // Try another path
    const meta = await fetchUrl('https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/README.md');
    console.log('README:', meta?.slice(0, 500));
  }
}
main();
