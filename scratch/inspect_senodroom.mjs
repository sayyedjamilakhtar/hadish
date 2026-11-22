import fs from 'fs';

const items = JSON.parse(fs.readFileSync('scratch/senodroom_b1.json', 'utf8'));
console.log('Total items in senodroom_b1:', items.length);

[0, 1, 5, 6, 10, 11, 20, 50, 100, 200, 300, 400, 438].forEach(idx => {
  const item = items[idx];
  const isObj = typeof item.english === 'object' && item.english !== null;
  console.log(`[Idx ${idx} / ID ${item.id}]`);
  if (isObj) {
    console.log('   Narrator:', item.english.narrator?.slice(0, 80));
    console.log('   Text snippet:', item.english.text?.slice(0, 100));
  } else {
    console.log('   Raw string:', item.english?.slice(0, 120));
  }
});
