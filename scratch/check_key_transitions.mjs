import fs from 'fs';

const lines = fs.readFileSync('scratch/all_378_eng_lines.txt', 'utf8').split('\n');
const chaps = JSON.parse(fs.readFileSync('scratch/book6_57_chapters.json', 'utf8'));

console.log('Total lines:', lines.length);

// Let's print out lines around the boundaries:
const checkPoints = [
  60, 65, 68, 69, 72, 73, 74, 75, 81, 82, 83, 84, 85, 86, 89, 90, 105, 106, 123, 124, 129, 130, 146, 147, 171, 172, 174, 175, 176, 177, 187, 188, 194, 195, 196, 197, 198, 199, 208, 209, 216, 217, 224, 225, 226, 227, 230, 231, 238, 239, 248, 249, 251, 252, 253, 254, 260, 261, 266, 267, 268, 269, 274, 275, 278, 279, 280, 281, 283, 284, 287, 288, 291, 292, 294, 295, 297, 298, 300, 301, 309, 310, 311, 312, 316, 317, 323, 324, 327, 328, 333, 334, 343, 344, 345, 346, 349, 350, 364, 365, 367, 368, 369, 370, 378
];

for (let id = 1; id <= 378; id++) {
  const line = lines[id - 1];
  // check if line matches any key topic
  const t = line.toLowerCase();
  if (
    t.includes('satan') || t.includes('right side') || t.includes('iqama') || t.includes('iqamah') ||
    t.includes('debt') || t.includes('forenoon') || t.includes('dawn') || t.includes('twelve') ||
    t.includes('sitting') || t.includes('eleven') || t.includes('thirteen') || t.includes('witr') ||
    t.includes('missed') || t.includes('quba') || t.includes('last part of the night') ||
    t.includes('ramadan') || t.includes('tarawih') || t.includes('sleep') || t.includes('house') ||
    t.includes('drowsy') || t.includes('forgotten') || t.includes('voice') || t.includes('fath') ||
    t.includes('sakinah') || t.includes('citron') || t.includes('stammer') || t.includes('ubayy') ||
    t.includes('listen') || t.includes('baqarah') || t.includes('kahf') || t.includes('kursi') ||
    t.includes('ahad') || t.includes('mu\'awwidh') || t.includes('envy') || t.includes('ahruf') ||
    t.includes('tartil') || t.includes('times') || t.includes('abasah') || t.includes('after \'asr') ||
    t.includes('before maghrib') || t.includes('two calls') || t.includes('khawf')
  ) {
    // console.log(line);
  }
}
