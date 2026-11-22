import https from 'https';

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      console.log(url, 'status:', res.statusCode);
      resolve(res.statusCode);
    }).on('error', (e) => {
      console.log(url, 'error:', e.message);
      resolve(500);
    });
  });
}

async function main() {
  await checkUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/sections/6/chapters.json');
  await checkUrl('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/chapters.json');
}
main();
