import fs from 'fs';
import { b5Part1Curated } from './curated-b5-part1.mjs';
import { b5Part2Curated } from './curated-b5-part2.mjs';
import { b5Part3Curated } from './curated-b5-part3.mjs';
import { b5Part4Curated } from './curated-b5-part4.mjs';
import { curatedB5Part5 } from './curated-b5-part5.mjs';
import { curatedB5Part6 } from './curated-b5-part6.mjs';
import { curatedB5Part7 } from './curated-b5-part7.mjs';

const src = JSON.parse(fs.readFileSync('scratch/b5_all_src.json', 'utf8'));

let missing = 0;
for (let id = 1; id <= 402; id++) {
  const srcItem = src.find(x => x.id === id);
  if (!srcItem) {
    console.error(`srcItem missing for id ${id}`);
    missing++;
    continue;
  }

  let c = null;
  if (id <= 60) c = b5Part1Curated[id];
  else if (id <= 120) c = b5Part2Curated[id];
  else if (id <= 180) c = b5Part3Curated[id];
  else if (id <= 240) c = b5Part4Curated[id];
  else if (id <= 300) c = curatedB5Part5.find(x => x.id === id);
  else if (id <= 355) c = curatedB5Part6.find(x => x.id === id);
  else c = curatedB5Part7.find(x => x.id === id);

  if (!c) {
    console.error(`curated missing for id ${id}`);
    missing++;
    continue;
  }
  if (!c.hinglishText || !c.englishText || !c.summaryMessage || !c.summaryMessageEnglish) {
    console.error(`Incomplete fields for id ${id}`);
    missing++;
  }
}

console.log(`Verification done! Missing / incomplete count: ${missing}`);
