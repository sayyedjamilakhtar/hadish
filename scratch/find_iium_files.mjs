import https from 'https';

https.get('https://www.iium.edu.my/deed/hadith/muslim/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/href=["']?[^"'>]+\.html["']?/gi);
    console.log('Matches:', matches ? matches.slice(0, 40) : 'none');
  });
}).on('error', err => console.log('Err:', err.message));
