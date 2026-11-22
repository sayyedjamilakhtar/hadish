import fs from 'fs';

async function main() {
  try {
    const res = await fetch('https://sunnah.com/muslim/5');
    const html = await res.text();
    fs.writeFileSync('scratch/sunnah_muslim_5.html', html, 'utf8');
    console.log(`Saved scratch/sunnah_muslim_5.html (${html.length} bytes)`);

    // Extract chapters
    const chapterMatches = [...html.matchAll(/class="chapterTitle"[^>]*>([\s\S]*?)<\/div>/g)];
    console.log('Chapter title matches:', chapterMatches.length);
  } catch (err) {
    console.error('Error fetching sunnah.com/muslim/5:', err.message);
  }
}

main();
