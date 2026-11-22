import fs from 'fs';

async function fetchJson(url) {
  console.log(`Fetching ${url}...`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return await res.json();
}

async function main() {
  try {
    const engData = await fetchJson('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim/sections/5.json');
    fs.writeFileSync('scratch/eng_sec5.json', JSON.stringify(engData, null, 2), 'utf8');
    console.log(`Saved scratch/eng_sec5.json with ${engData.hadiths?.length} hadiths.`);

    const araData = await fetchJson('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim/sections/5.json');
    fs.writeFileSync('scratch/ara_sec5.json', JSON.stringify(araData, null, 2), 'utf8');
    console.log(`Saved scratch/ara_sec5.json with ${araData.hadiths?.length} hadiths.`);
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
}

main();
