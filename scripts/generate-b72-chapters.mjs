import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-72.json', 'utf8'));

const chapterUrduTitles = {
  1: "Shikar Par Bismillah Kehne Ka Bayan",
  2: "Mi'rad (Be-Pankh Ke Teer) Se Shikar Karne Ka Bayan",
  3: "Mi'rad Ke Chaude Hisse Se Shikar Hone Ka Bayan",
  4: "Kamaan Se Teer Chala Kar Shikar Karne Ka Bayan",
  5: "Kankari Ya Gulel Se Shikar Karne Ki Mumani'at Ka Bayan",
  6: "Shikari Ya Maweshi Ke Kuttay Ke Siwa Kutta Paalne Ki Mumani'at",
  7: "Agar Shikari Kutta Shikar Mein Se Khud Kha Le To Uska Hukum",
  8: "Agar Shikar Do Ya Teen Din Baad Mile To Uska Hukum",
  9: "Agar Shikar Par Apna Kutta Aur Dusra Kutta Dono Milein",
  10: "Shikar Karne Ke Fazail Aur Umoor Ka Bayan",
  11: "Pahadon Par Shikar Karne Ka Bayan",
  12: "Samandari Shikar Aur Machli Ka Halal Hone Ka Bayan",
  13: "Tiddi (Locust) Khane Ke Jawaz Ka Bayan",
  14: "Majoosion Ke Bartan Aur Murdaar Ka Bayan",
  15: "Zibah Par Bismillah Kehne Ka Bayan",
  16: "Buton Aur Aastano Par Zibah Kiye Gaye Jaanwaron Ki Mumani'at",
  17: "Nabi (ﷺ) Ka Farman Ke Allah Ke Naam Par Zibah Karo",
  18: "Khoon Bahane Wale Auzaar (Loha, Pathar, Narkul) Se Zibah Ka Bayan",
  19: "Aurat Ya Laundi Ke Zibah Karne Ka Jawaz",
  20: "Daant, Haddi Aur Naakhun Se Zibah Karne Ki Mumani'at",
  21: "Dehati (Badwi) Ke Zibah Ka Hukum",
  22: "Ahle Kitab (Yahud-o-Nasara) Ke Zabiha Ka Bayan",
  23: "Bhaag Jaane Wale Paaltu Jaanwar Ka Shikar Ki Tarah Hukum",
  24: "Nahar (Oont) Aur Zibah (Bakri-Gaay) Ka Bayan",
  25: "Muthla (Jaanwar Ke Ang Kaatne) Aur Baandh Kar Teer Marne Ki Mumani'at",
  26: "Murghi (Chicken) Ka Gosht Khane Ka Bayan",
  27: "Ghode (Horse) Ka Gosht Khane Ka Bayan",
  28: "Gharelu Gadhe (Donkey) Ka Gosht Haraam Hone Ka Bayan",
  29: "Kucheli (Cheerne Phadne Wale) Darindo Ke Gosht Ki Mumani'at",
  30: "Murdaar Jaanwar Ki Khaal Dabaghat (Rangne) Ke Baad Paak Hone Ka Bayan",
  31: "Mushk (Kasturi) Ki Pakeezgi Aur Fazeelat Ka Bayan",
  32: "Khargosh (Rabbit) Ka Gosht Khane Ka Bayan",
  33: "Zabb (Saanda/Desert Lizard) Khane Ka Bayan",
  34: "Jamay Hue Ya Pighlay Hue Ghee Mein Chuha Girne Ka Hukum",
  35: "Jaanwaron Ke Chehre Par Daagh Lagane Ki Mumani'at",
  36: "Maal-e-Ghaneemat Ke Jaanwar Ko Saathiyon Ki Ijazat Ke Baghair Zibah Karne Ki Mumani'at",
  37: "Bhaag Jaane Wale Oont Ko Teer Maar Kar Qaboo Karna",
  38: "Muztar (Shadeed Majboor) Shakhs Ka Jaan Bachane Ke Liye Murdaar Khana"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b72-chapters-data.mjs', 'export const b72Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b72-chapters-data.mjs with', chapters.length, 'chapters.');

