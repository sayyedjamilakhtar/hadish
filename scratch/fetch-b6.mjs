import https from 'https';
import fs from 'fs';

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        fs.writeFileSync(dest, data, 'utf8');
        console.log(`Downloaded ${dest} (${data.length} bytes)`);
        resolve();
      });
    }).on('error', reject);
  });
}

async function main() {
  await download('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/sections/6.json', 'scratch/eng_sec6.json');
  await download('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim/sections/6.json', 'scratch/ara_sec6.json');
  console.log('Both files downloaded successfully!');
}
main();
