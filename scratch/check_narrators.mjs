import fs from 'fs';

const cw = JSON.parse(fs.readFileSync('scratch/cheesewithsauce_b1.json', 'utf8'));

// Count common narrator starts in cw.english
const narrators = new Map();
cw.forEach(item => {
  const text = item.english;
  // Match e.g. "It is narrated on the authority of X that", "X reported:", "X said:"
  let narrator = "Sahaba-e-Karam";
  const m1 = text.match(/^(?:It is narrated on the authority of|It is reported on the authority of|Narrated on the authority of|On the authority of)\s+([^,:\.\(]+)/i);
  const m2 = text.match(/^([A-Z][a-zA-Z'\s\-]+)\s+(?:reported|narrated|said|told):/i);
  const m3 = text.match(/^(?:This hadith has been narrated|The same hadith has been transmitted|A hadith like this has been transmitted)\s+(?:by|on the authority of|from)\s+([^,:\.\(]+)/i);
  
  if (m1) narrator = m1[1].trim();
  else if (m2) narrator = m2[1].trim();
  else if (m3) narrator = m3[1].trim();
  
  narrators.set(narrator, (narrators.get(narrator) || 0) + 1);
});

console.log('Top 25 narrators:');
const sorted = [...narrators.entries()].sort((a, b) => b[1] - a[1]);
sorted.slice(0, 25).forEach(([name, count]) => console.log(`${name}: ${count}`));
