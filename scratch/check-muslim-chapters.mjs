import https from 'https';
import fs from 'fs';

function getJson(path) {
  return new Promise((resolve) => {
    const opts = {
      hostname: 'api.github.com',
      path: path,
      headers: { 'User-Agent': 'Mozilla/5.0' }
    };
    https.get(opts, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

async function main() {
  const chaps = await getJson('/repos/AhmedBaset/hadith-json/contents/db/by_chapter/the_9_books/muslim');
  if (Array.isArray(chaps)) {
    console.log(`Found ${chaps.length} chapter files for Muslim!`);
    fs.writeFileSync('scratch/muslim_chapter_files.json', JSON.stringify(chaps.map(x => ({ name: x.name, download_url: x.download_url })), null, 2), 'utf8');
    console.log('Sample file names:', chaps.slice(0, 10).map(x => x.name));
  } else {
    console.log('Response:', chaps);
  }
}
main();
