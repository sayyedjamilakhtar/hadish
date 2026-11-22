import https from 'https';
import fs from 'fs';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  const content = await fetchUrl('https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/db/by_chapter/the_9_books/muslim/6.json');
  fs.writeFileSync('scratch/ahmedbaset_book6.json', content, 'utf8');
  console.log('Downloaded scratch/ahmedbaset_book6.json, length:', content.length);
  const data = JSON.parse(content);
  console.log('Item count in 6.json:', data.length);
  console.log('Sample item:', data[0]);
}
main();
