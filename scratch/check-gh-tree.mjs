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
  const root = await getJson('/repos/AhmedBaset/hadith-json/contents');
  console.log('root items:', root?.map(x => x.name));
  const db = await getJson('/repos/AhmedBaset/hadith-json/contents/db');
  console.log('db items:', db?.map(x => x.name));
}
main();
