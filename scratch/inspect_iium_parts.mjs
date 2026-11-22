import fs from 'fs';

async function fetchAndCheck(url, fname) {
  console.log(`Fetching ${url}...`);
  const res = await fetch(url);
  const text = await res.text();
  fs.writeFileSync(fname, text, 'utf8');
  const h1Match = text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : 'No H1';
  console.log(`${fname}: Title = ${title}, Length = ${text.length}`);
  const chapters = [...text.matchAll(/Chapter\s+(\d+)\s*:\s*([^<\n\r]+)/gi)].map(m => `${m[1]}: ${m[2].trim()}`);
  console.log(`Found ${chapters.length} chapters.`);
  if (chapters.length > 0) {
    console.log('First 3:', chapters.slice(0, 3));
    console.log('Last 3:', chapters.slice(chapters.length - 3));
  }
}

async function main() {
  await fetchAndCheck('https://www.iium.edu.my/deed/hadith/muslim/004b_smt.html', 'scratch/iium_4b.html');
  await fetchAndCheck('https://www.iium.edu.my/deed/hadith/muslim/004c_smt.html', 'scratch/iium_4c.html');
  await fetchAndCheck('https://www.iium.edu.my/deed/hadith/muslim/005_smt.html', 'scratch/iium_5.html');
}

main();
