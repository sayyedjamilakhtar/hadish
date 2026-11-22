import fs from 'fs';

const src = JSON.parse(fs.readFileSync('scratch/b6_all_src.json', 'utf8'));

src.forEach(h => {
  if (h.eng && h.eng.includes('Teaching:')) {
    console.log(`Hadith ${h.id} has 'Teaching:'`);
  }
});
