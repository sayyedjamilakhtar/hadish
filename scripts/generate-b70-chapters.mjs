import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-70.json', 'utf8'));

const chapterUrduTitles = {
  1: "Pakiza Aur Halal Cheezein Khane Ka Bayan",
  2: "Khane Ke Shuru Mein Bismillah Kehne Aur Daayein Hath Se Khane Ka Bayan",
  3: "Apne Saamne Se Khane Ka Bayan",
  4: "Doosron Ke Sath Bartan Ke Aas-Paas Se Khane Ka Bayan",
  5: "Khane Aur Deegar Kaamo Mein Daayein Taraf Se Shuru Karne Ka Bayan",
  6: "Pet Bhar Kar Khana Khane Ka Bayan",
  7: "Andhe Aur Mazoor Par Khana Khane Mein Koi Haraj Na Hone Ka Bayan",
  8: "Bareek Roti Aur Dastarkhwan Par Khane Ka Bayan",
  9: "Sattu (Sawiq) Khane Ka Bayan",
  10: "Nabi (ﷺ) Khane Ka Naam Jane Baghair Na Khate The",
  11: "Ek Aadmi Ka Khana Do Ke Liye Kafi Hone Ka Bayan",
  12: "Momin Ek Aant Mein Aur Kafir Saat Aanto Mein Khata Hai",
  13: "Tek Laga Kar Khane Se Parhez Ka Bayan",
  14: "Bhuna Hua Gosht Khane Ka Bayan",
  15: "Khazeera (Aate Aur Charbi Ka Salan) Ka Bayan",
  16: "Aqit (Sookha Paneer) Khane Ka Bayan",
  17: "Silq (Chukandar/Sabzi) Aur Jao Ka Bayan",
  18: "Daanton Se Haddi Ka Gosht Chaba Kar Khane Ka Bayan",
  19: "Dasti (Agle Paon) Ka Gosht Khane Ka Bayan",
  20: "Chhuri Se Gosht Kaatne Ka Bayan",
  21: "Nabi (ﷺ) Ne Kabhi Kisi Khane Mein Aib Nahi Nikala",
  22: "Jao Ke Chhilke Door Karne Ke Liye Phoonk Marne Ka Bayan",
  23: "Nabi (ﷺ) Aur Sahaba-e-Kiram Ki Saadgi-e-Khurak Ka Bayan",
  24: "Talbina (Daliye) Ke Fawaid Aur Khane Ka Bayan",
  25: "Thareed (Shorbe Mein Bheegi Roti) Ki Fazeelat Ka Bayan",
  26: "Bhuni Hui Bakri Ka Bayan",
  27: "Ghar Mein Aur Safar Mein Khana Zakheera Karne Ka Bayan",
  28: "Hais (Khajoor, Makhan Aur Paneer Ka Halwa) Ka Bayan",
  29: "Chaandi Lage Bartan Mein Khane Ka Hukum",
  30: "Mukhtalif Khano Ke Zikr Ka Bayan",
  31: "Saalan (Udam) Ke Sath Roti Khane Ka Bayan",
  32: "Meethi Cheezein Aur Shehad Khane Ka Bayan",
  33: "Kaddu (Ghiya/Dubba) Khane Ki Fazeelat Ka Bayan",
  34: "Deeni Bhaiyon Ke Liye Dawat Tayyar Karne Ka Bayan",
  35: "Kisi Ko Dawat De Kar Apne Kaam Par Chale Jane Ka Bayan",
  36: "Shorba (Soup) Peene Ka Bayan",
  37: "Qadeed (Sukhaya Hua Namkeen Gosht) Ka Bayan",
  38: "Dastarkhwan Par Saathi Ko Luqma Ya Cheez Pesh Karne Ka Bayan",
  39: "Kakdi (Kheera) Aur Taza Khajoor Milakar Khane Ka Bayan",
  40: "Taza Khajoor (Rutab) Khane Ka Bayan",
  41: "Taza Aur Sookhi Khajoor Ka Bayan",
  42: "Khajoor Ka Gaabha (Jummār) Khane Ka Bayan",
  43: "Ajwa Khajoor Ki Fazeelat Ka Bayan",
  44: "Ek Sath Do Do Khajoorein Khane Ki Mumani'at",
  45: "Kakdi (Qithā) Khane Ka Bayan",
  46: "Khajoor Ke Darakht Ki Barkat Ka Bayan",
  47: "Do Qism Ke Phal Ya Khane Ek Sath Jama Karne Ka Bayan",
  48: "Mehmano Ko Das-Das Karke Bula Kar Khilana",
  49: "Lehsun Aur Badboodar Sabzi Khane Ka Hukum",
  50: "Kabath (Peelu Ke Darakht Ka Phal) Khane Ka Bayan",
  51: "Khane Ke Baad Kulli (Mouth Rinse) Karne Ka Bayan",
  52: "Khane Ke Baad Ungliyan Chaatne Ka Bayan",
  53: "Haath Saaf Karne Ke Rumaal (Mandeel) Ka Bayan",
  54: "Khane Se Farigh Hokar Dua Padhne Ka Bayan",
  55: "Apne Khadim (Mulaazim) Ke Sath Baith Kar Khana Khane Ka Bayan",
  56: "Khana Kha Kar Allah Ka Shukr Ada Karne Ka Bayan",
  57: "Dawat Mein Saath Aane Wale Shakhs Ki Ijazat Mangne Ka Bayan",
  58: "Jab Shaam Ka Khana Haazir Ho Aur Namaz Ka Waqt Ho Jaye",
  59: "Khana Kha Chuko To Dastarkhwan Se Muntashir Ho Jao"
};

const chapters = rawBook.chapters.map(c => {
  const num = c.num;
  return {
    ...c,
    hinglishTitle: chapterUrduTitles[num] || c.title
  };
});

fs.writeFileSync('scripts/b70-chapters-data.mjs', 'export const b70Chapters = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully generated scripts/b70-chapters-data.mjs with', chapters.length, 'chapters.');

