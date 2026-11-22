import fs from 'fs';

if (fs.existsSync('scratch/muslim_chapter_files.json')) {
  const m = JSON.parse(fs.readFileSync('scratch/muslim_chapter_files.json', 'utf8'));
  console.log('muslim_chapter_files:', m);
}
