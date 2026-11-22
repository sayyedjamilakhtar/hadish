import fs from 'fs';

const chaps = JSON.parse(fs.readFileSync('scratch/book5_52_chapters.json', 'utf8'));

// Exact hadith ranges for 1..52
const ranges = {
  1: [1, 12],
  2: [13, 15],
  3: [16, 20],
  4: [21, 28],
  5: [29, 30],
  6: [31, 37],
  7: [38, 38],
  8: [39, 48],
  9: [49, 51],
  10: [52, 55],
  11: [56, 57],
  12: [58, 58],
  13: [59, 60],
  14: [61, 73],
  15: [74, 75],
  16: [76, 78],
  17: [79, 85],
  18: [86, 97],
  19: [98, 103],
  20: [104, 133],
  21: [134, 145],
  22: [146, 151],
  23: [152, 154],
  24: [155, 160],
  25: [161, 172],
  26: [173, 189],
  27: [190, 195],
  28: [196, 203],
  29: [204, 214],
  30: [215, 217],
  31: [218, 226],
  32: [227, 240], // Ibrad (includes Abu Dharr 240)
  33: [241, 247], // Fire's breath & mid-day heat
  34: [248, 256], // Asr early
  35: [257, 267], // Missing Asr & Khandaq
  36: [268, 279], // Merit of Fajr & Asr, moon vision, Bardayn
  37: [280, 282], // Maghrib at sunset
  38: [283, 296], // Isha delay & Atamah
  39: [297, 299], // Taghlis (Fajr at dawn)
  40: [300, 311], // Delaying prayers & rulers
  41: [312, 325], // Congregational prayer & burning houses
  42: [326, 328], // Blind man attending upon Adhan
  43: [329, 330], // Leaving mosque after Adhan
  44: [331, 332], // Isha & Fajr in congregation
  45: [333, 338], // Rain / cold excuse
  46: [339, 345], // Voluntary in homes & on clean mats
  47: [346, 352], // Waiting for prayer in mosque
  48: [353, 364], // Many steps & Banu Salima & 5 rivers
  49: [365, 368], // Sitting till sunrise & beloved places
  50: [369, 379], // Who leads (Quran & eldest)
  51: [380, 399], // Qunut Nazilah
  52: [400, 402]  // Missed prayers (sleeping in valley)
};

// Check continuity and 402 coverage
let prevEnd = 0;
for (let num = 1; num <= 52; num++) {
  const [start, end] = ranges[num];
  if (start !== prevEnd + 1) {
    console.error(`Discontinuity at Ch ${num}: expected ${prevEnd + 1}, got ${start}`);
  }
  prevEnd = end;
  
  const c = chaps.find(x => x.num === num);
  if (!c) {
    console.error(`Chapter ${num} missing in chaps!`);
    continue;
  }
  const nums = [];
  for (let i = start; i <= end; i++) nums.push(i);
  c.hadithNums = nums;
}
console.log(`Final chapter ends at hadith: ${prevEnd} (Expected: 402)`);

fs.writeFileSync('scratch/book5_52_chapters.json', JSON.stringify(chaps, null, 2), 'utf8');
console.log('Successfully updated scratch/book5_52_chapters.json!');
