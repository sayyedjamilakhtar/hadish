import fs from 'fs';

for (let i = 1; i <= 94; i++) {
  const p = `data/bukhari/book-${i}.json`;
  if (!fs.existsSync(p)) continue;
  const b = JSON.parse(fs.readFileSync(p, 'utf8'));
  const hadiths = b.hadiths || [];
  const formattedCount = hadiths.filter(h => h.hinglishText && h.hinglishText.includes('<ul>')).length;
  const hasNarrator = hadiths.filter(h => h.narrator && h.narrator.startsWith('Riwayat hai:')).length;
  console.log(`Book ${i}: ${hadiths.length} hadiths | with ul: ${formattedCount} | valid narrator: ${hasNarrator}`);
}

