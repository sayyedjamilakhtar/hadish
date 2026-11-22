import https from 'https';
import fs from 'fs';

function fetchUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      console.log('Status for', url, ':', res.statusCode);
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        console.log('Redirecting to:', res.headers.location);
        fetchUrl(res.headers.location).then(resolve);
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', (e) => {
      console.log('Error:', e.message);
      resolve(null);
    });
  });
}

async function main() {
  const html = await fetchUrl('https://abdurrahman.org/hadith/sahih-muslim/sahih-muslim-book-06/');
  if (html && html.length > 1000) {
    fs.writeFileSync('scratch/abdurrahman_b6.html', html, 'utf8');
    console.log('Saved scratch/abdurrahman_b6.html, length:', html.length);
  }
}
main();
