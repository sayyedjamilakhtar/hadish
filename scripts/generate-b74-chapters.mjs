import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-74.json', 'utf8'));

const chapterUrduTitles = {
  1: "Sharab Aur Juye Ki Hurmat Ka Bayan",
  2: "Angoor Aur Deegar Cheezon Ki Sharab Ka Bayan",
  3: "Kacchi Aur Pakki Khajoor Ki Sharab Ki Hurmat",
  4: "Shehad Ki Sharab (Bit'a) Ka Bayan",
  5: "Sharab Har Aisi Cheez Hai Jo Aql Par Parda Daal De",
  6: "Sharab Ko Doosra Naam Dekar Halal Samajhne Wale Ka Bayan",
  7: "Makhsoos Bartano Mein Nabeez Banane Ka Bayan",
  8: "Nabi (ﷺ) Ka Pehle Mana Kiye Gaye Bartano Ki Ijazat Dena",
  9: "Khajoor Ka Sharbat (Nabeez) Jab Tak Nashawar Na Ho Halal Hai",
  10: "Bazeq (Pakai Hui Sharab) Aur Har Nashawar Cheez Ki Mumani'at",
  11: "Kacchi Aur Pakki Khajoor Ko Milakar Nabeez Banane Ki Mumani'at",
  12: "Doodh Peene Ki Fazeelat Ka Bayan",
  13: "Meetha Aur Paak Paani Peene Ka Bayan",
  14: "Doodh Mein Paani Milakar Peene Ka Bayan",
  15: "Meetha Sharbat Aur Shehad Peene Ka Bayan",
  16: "Khade Hokar Paani Peene Ka Bayan",
  17: "Oont Par Sawaari Ki Halat Mein Peene Ka Bayan",
  18: "Peene Mein Daayein Taraf Se Shuru Karne Ka Bayan",
  19: "Bade Shakhs Ko Pehle Dene Ke Liye Daayein Wale Se Ijazat Lena",
  20: "Hauz Mein Munh Laga Kar Paani Peene Ka Bayan",
  21: "Chhoton Ka Badon Ko Paani Pilana Aur Khidmat Karna",
  22: "Raat Ko Bartan Dhakne Aur Mashkeeza Baandhne Ka Hukum",
  23: "Mashkeeze Ka Munh Mod Kar Peene Ki Mumani'at",
  24: "Mashkeeze Ke Munh Se Seedha Paani Peene Ka Bayan",
  25: "Peete Waqt Bartan Mein Saans Lene Ki Mumani'at",
  26: "Do Ya Teen Saanson Mein Thehar Kar Peene Ka Bayan",
  27: "Sone Ke Bartano Mein Peene Ki Mumani'at",
  28: "Chaandi Ke Bartano Mein Peene Ki Mumani'at",
  29: "Lakdi Ke Pyale Mein Paani Peene Ka Bayan",
  30: "Nabi Kareem (ﷺ) Ke Mubarik Pyale Mein Peene Ka Bayan",
  31: "Ba-Barkat Paani (Aab-e-Zamzam Waghaira) Peene Ka Bayan"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b74-chapters-data.mjs', 'export const b74Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b74-chapters-data.mjs with', chapters.length, 'chapters.');

