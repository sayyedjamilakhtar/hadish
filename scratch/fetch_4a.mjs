import fs from 'fs';

async function fetch4a() {
  const res = await fetch('https://www.iium.edu.my/deed/hadith/muslim/004a_smt.html');
  const text = await res.text();
  fs.writeFileSync('scratch/iium_4a.html', text, 'utf8');
  console.log(`scratch/iium_4a.html length: ${text.length}`);
  const chapters = [...text.matchAll(/Chapter\s+(\d+)\s*:\s*([^<\n\r]+)/gi)].map(m => `${m[1]}: ${m[2].trim()}`);
  console.log(`Found ${chapters.length} chapters.`);
  console.log('First 5:', chapters.slice(0, 5));
  console.log('Last 5:', chapters.slice(chapters.length - 5));
}

fetch4a();
