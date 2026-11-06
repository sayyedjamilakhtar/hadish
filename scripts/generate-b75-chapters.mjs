import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-75.json', 'utf8'));

const chapterUrduTitles = {
  1: "Beemari Gunaahon Ka Kaffara Ban Jane Ka Bayan",
  2: "Shadeed Beemari Aur Takleef Ka Bayan",
  3: "Sabse Zyada Aazmaish Ambiya Par Phir Nek Logon Par Aane Ka Bayan",
  4: "Beemar Ki Ayadat (Mizaaj-Pursi) Karne Ka Wujoob",
  5: "Be-Hosh Mareez Ki Ayadat Karne Ka Bayan",
  6: "Mirgi (Epilepsy) Ke Mareez Ki Fazeelat Aur Sabr Ka Bayan",
  7: "Na-Bina (Aankhon Ki Roshni Chhinn Jane) Par Sabr Ki Fazeelat",
  8: "Auraton Ka Mareez Mardo Ki Ayadat Karne Ka Bayan",
  9: "Beemar Bachhon Ki Ayadat Karne Ka Bayan",
  10: "Dehati (Badwi) Mareez Ki Ayadat Ka Bayan",
  11: "Mushrik Ya Ghair-Muslim Mareez Ki Ayadat Ka Bayan",
  12: "Mareez Ki Ayadat Ke Dauran Namaz Ka Waqt Ho Jane Ka Bayan",
  13: "Mareez Ke Jism Par Dast-e-Shafqat Rakhne Ka Bayan",
  14: "Mareez Ko Tasalli Dena Aur Mareez Ka Jawab Dena",
  15: "Sawaar Hokar Ya Paidal Chalkar Mareez Ki Ayadat Ko Jana",
  16: "Mareez Ka Dard Ka Izhaar Karna (Haaye Mera Sar Waghaira)",
  17: "Mareez Ka Yeh Kehna Ke Mere Paas Se Uth Jao",
  18: "Beemar Bachhe Ko Dua Karwane Ke Liye Le Jana",
  19: "Mareez Ka Takleef Ki Wajah Se Maut Ki Tamanna Karne Ki Mumani'at",
  20: "Mareez Ke Liye Shifa Aur Sehat Ki Dua Mangna",
  21: "Ayadat Karne Wale Ka Mareez Ke Paas Wuzu Karna Aur Damm Karna",
  22: "Waba (Epidemic) Aur Bukhar Ko Door Karne Ki Dua Ka Bayan"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b75-chapters-data.mjs', 'export const b75Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b75-chapters-data.mjs with', chapters.length, 'chapters.');

