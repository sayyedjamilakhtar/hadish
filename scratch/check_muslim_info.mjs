import fs from 'fs';

async function main() {
  const res = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json');
  const data = await res.json();
  const m = data['muslim'];
  console.log('muslim keys:', Object.keys(m));
  console.log('metadata:', m.metadata);
  console.log('sections:', m.sections);
  console.log('section_details:', Object.keys(m.section_details || {}));
  if (m.section_details && m.section_details['5']) {
    console.log('section 5 details:', m.section_details['5']);
  }
}
main();
