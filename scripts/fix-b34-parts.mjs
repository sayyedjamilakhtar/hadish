// scripts/fix-b34-parts.mjs
import fs from 'fs';

function wrapWithLi(text, isEnglish = false) {
  if (text.includes('<li>')) return text;
  // If it's a bare <p>...</p>
  const match = text.match(/<p>([\s\S]*?)<\/p>/);
  if (!match) return text;
  const inner = match[1].trim();

  // Try to find a colon or split
  if (inner.includes(': "') || inner.includes(':\n"') || inner.includes(': \n"')) {
    const parts = inner.split(/:\s*"/);
    const prefix = parts[0].trim();
    const quote = parts.slice(1).join(':"').trim().replace(/^"|"$/g, '');
    const strongLabel = isEnglish ? "He (ﷺ) said:" : "Aap (ﷺ) ne farmaya:";
    return `<p>${prefix}:</p>\n<ul>\n  <li><strong>${strongLabel}</strong> "${quote}"</li>\n</ul>`;
  }

  // Otherwise, wrap the statement
  const strongLabel = isEnglish ? "Narrated:" : "Hadees-e-Mubarak:";
  return `<p>${isEnglish ? "The narration states:" : "Riwayat me hai:"}</p>\n<ul>\n  <li><strong>${strongLabel}</strong> "${inner}"</li>\n</ul>`;
}

// 1. Fix Part 4 colons
let p4 = fs.readFileSync('scripts/b34-data-part4.mjs', 'utf8');
p4 = p4.replace(/(\n\s*id)\s+(\d+,)/g, '$1: $2');
fs.writeFileSync('scripts/b34-data-part4.mjs', p4, 'utf8');

// 2. Fix Part 3 hadiths that don't have <li>
import('./b34-data-part3.mjs').then(({ book34Part3 }) => {
  const updated3 = book34Part3.map(h => {
    return {
      ...h,
      hinglishText: wrapWithLi(h.hinglishText, false),
      englishText: wrapWithLi(h.englishText, true)
    };
  });
  const content3 = `// scripts/b34-data-part3.mjs\n// Book 34: Sales and Trade (كتاب البيوع) - Hadiths 91 to 135\n\nexport const book34Part3 = ${JSON.stringify(updated3, null, 2)};\n`;
  fs.writeFileSync('scripts/b34-data-part3.mjs', content3, 'utf8');
  console.log('Part 3 updated cleanly.');

  // 3. Fix Part 4 hadiths that don't have <li>
  import('./b34-data-part4.mjs').then(({ book34Part4 }) => {
    const updated4 = book34Part4.map(h => {
      return {
        ...h,
        hinglishText: wrapWithLi(h.hinglishText, false),
        englishText: wrapWithLi(h.englishText, true)
      };
    });
    const content4 = `// scripts/b34-data-part4.mjs\n// Book 34: Sales and Trade (كتاب البيوع) - Hadiths 136 to 184\n\nexport const book34Part4 = ${JSON.stringify(updated4, null, 2)};\n`;
    fs.writeFileSync('scripts/b34-data-part4.mjs', content4, 'utf8');
    console.log('Part 4 updated cleanly.');
  });
});
