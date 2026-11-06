import fs from 'fs';

for (let i = 65; i <= 97; i++) {
  try {
    const b = JSON.parse(fs.readFileSync(`data/bukhari/book-${i}.json`, 'utf8'));
    console.log(`${i}: title="${b.title}" | arabic="${b.arabicTitle}" | ch1="${b.chapters?.[0]?.title}"`);
  } catch (e) {
    console.log(`${i}: error ${e.message}`);
  }
}
