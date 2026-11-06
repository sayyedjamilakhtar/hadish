import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-73.json', 'utf8'));

const chapterUrduTitles = {
  1: "Qurbani (Al-Udhiya) Ki Sunnat Ka Bayan",
  2: "Imam Ka Logon Ke Darmiyan Qurbani Ke Jaanwar Taqseem Karna",
  3: "Musafir Aur Auraton Ki Taraf Se Qurbani Ka Bayan",
  4: "Yaum-un-Nahr (Eid Ke Din) Gosht Ki Khwahish Ka Bayan",
  5: "Eid Ke Din (Yaum-un-Nahr) Qurbani Karne Ka Bayan",
  6: "Eidgah (Musalla) Mein Qurbani Aur Nahr Karne Ka Bayan",
  7: "Nabi Kareem (ﷺ) Ka Do Seengon Wale Mote Mendhon Ki Qurbani Karna",
  8: "Abu Burda Ke Liye Chhe Maah Ke Bakre Ki Qurbani Ki Makhsoos Ijazat",
  9: "Apne Haath Se Qurbani Ka Jaanwar Zibah Karne Ka Bayan",
  10: "Doosre Ki Taraf Se Ya Niyabat Mein Qurbani Ka Jaanwar Zibah Karna",
  11: "Eid Ki Namaz Ke Baad Qurbani Zibah Karne Ka Bayan",
  12: "Jisne Eid Ki Namaz Se Pehle Zibah Kiya Wo Dobara Qurbani Kare",
  13: "Zibah Ke Waqt Jaanwar Ke Pehlu Par Apna Kadam Mubarak Rakhna",
  14: "Zibah Karte Waqt Bismillah Aur Takbeer Kehne Ka Bayan",
  15: "Hadi Ka Jaanwar Makkah Bhejne Wale Par Koi Cheez Haraam Na Hone Ka Bayan",
  16: "Qurbani Ka Gosht Khane Aur Safar Ke Liye Tosha Banane Ka Bayan"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b73-chapters-data.mjs', 'export const b73Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b73-chapters-data.mjs with', chapters.length, 'chapters.');

