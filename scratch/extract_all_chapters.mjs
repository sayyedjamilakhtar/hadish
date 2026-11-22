import fs from 'fs';

const p1 = fs.readFileSync('scratch/iium_muslim_1.html', 'utf8');
const p2 = fs.readFileSync('scratch/iium_muslim_1a.html', 'utf8');

function getTitles(html) {
  const reg = /<a\s+name=["']?[^"'>]+["']?>\s*Chapter\s+(\d+)\s*:\s*([^<]+)<\/a>/gi;
  const list = [];
  let m;
  while ((m = reg.exec(html)) !== null) {
    list.push({ num: parseInt(m[1]), title: m[2].replace(/\s+/g, ' ').trim() });
  }
  return list;
}

const all = [...getTitles(p1), ...getTitles(p2)];
console.log('Total chapters:', all.length);
fs.writeFileSync('scratch/all_92_chapters.json', JSON.stringify(all, null, 2), 'utf8');
console.log('Saved scratch/all_92_chapters.json');
