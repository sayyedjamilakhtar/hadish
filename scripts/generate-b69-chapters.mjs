import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-69.json', 'utf8'));

const chapterUrduTitles = {
  1: "Ahl-o-Ayaal Par Kharch Karne Ki Fazeelat Aur Sawab Ka Bayan",
  2: "Biwi Aur Bachhon Par Kharch Karne Ke Wujoob Ka Bayan",
  3: "Ahl-o-Ayaal Ke Liye Saal Bhar Ka Ration Jama Rakhne Ka Bayan",
  4: "Ghaib Shauhar Ki Biwi Aur Bachhe Ke Kharch Ka Bayan",
  5: "Maaon Ka Bachhon Ko Do Saal Doodh Pilane Ka Bayan",
  6: "Aurat Ka Apne Shauhar Ke Ghar Mein Kaam-Kaaj Karne Ka Bayan",
  7: "Biwi Ke Liye Khaadim (Mulaazim) Ka Intezam Karne Ka Bayan",
  8: "Mard Ka Apne Ghar Walon Ke Kaam-Kaaj Mein Hath Batane Ka Bayan",
  9: "Jab Shauhar Kharcha Na De To Biwi Ka Dastoor Ke Mutabiq Baghair Ijazat Lene Ka Bayan",
  10: "Aurat Ka Shauhar Ke Maal-o-Daulat Ki Hifazat Karne Ka Bayan",
  11: "Biwi Ko Dastoor Ke Mutabiq Libas Muhayya Karne Ka Bayan",
  12: "Biwi Ka Shauhar Ke Bachhon Ki Dekh-Bhaal Mein Madad Karne Ka Bayan",
  13: "Tung-Dast (Ghareeb) Shakhs Ka Apne Ghar Walon Par Kharcha Karne Ka Bayan",
  14: "Waris Par Kaffalat Ka Bojh Aur Aurat Ke Hisse Ka Bayan",
  15: "Jo Shakhs Qarz Ya Be-Sahara Ahl-o-Ayaal Chhod Jaye Uski Zimmedari Nabi (ﷺ) Par Hone Ka Bayan",
  16: "Azaad Kardah Laundiyan Ya Deegar Auraton Ka Doodh Pilana (Razaa'at) Ka Bayan"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b69-chapters-data.mjs', 'export const b69Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b69-chapters-data.mjs with', chapters.length, 'chapters.');

