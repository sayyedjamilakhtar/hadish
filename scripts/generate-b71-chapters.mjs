import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-71.json', 'utf8'));

const chapterUrduTitles = {
  1: "Bachhe Ki Pedaish Par Naam Rakhne, Tahneek Aur Aqiqa Ka Bayan",
  2: "Aqiqa Ke Zariye Bachhe Se Takleef (Baal) Door Karne Ka Bayan",
  3: "Fara' (Pehle Bachhe Ki Buton Ke Naam Qurbani) Ki Mumani'at",
  4: "Ateera (Maah-e-Rajab Ki Makhsoos Qurbani) Ki Mumani'at"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b71-chapters-data.mjs', 'export const b71Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b71-chapters-data.mjs with', chapters.length, 'chapters.');

