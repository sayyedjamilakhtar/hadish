import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-79.json', 'utf8'));

const hinglishTitles = {
  1: "Salam Ki Ibteda Aur Hazrat Adam (A.S.) Ko Salam Ka Hukum",
  2: "Doosron Ke Gharon Mein Ijazat Lekar Aur Salam Karke Dakhil Hone Ka Hukum",
  3: "As-Salam Allah Ta'ala Ke Mubarak Naamon Mein Se Ek Hai",
  4: "Kam Tadaad Wale Zyada Tadaad Walon Ko Salam Karein",
  5: "Sawar Shakhs Paidal Chalne Wale Ko Salam Kare",
  6: "Chalne Wala Baithe Hue Shakhs Ko Salam Kare",
  7: "Chhota Shakhs Umar Mein Bade Ko Salam Kare",
  8: "Salam Ko Aam Karne Ka Hukum Aur Iski Fazeelat",
  9: "Jaan-Pehchan Wale Aur Ajnabi Sabhi Ko Salam Karna",
  10: "Pardah Ki Aayat (Aayat-e-Hijab) Aur Iski Ahmiyat",
  11: "Ijazat Talab Karna Nigahon Ki Hifazat Ke Liye Hai",
  12: "Jism Ke Aaza Ka Zina (Aankh, Kaan, Zaban Aur Hath)",
  13: "Teen Martaba Salam Aur Ijazat Talab Karne Ka Tareeqa",
  14: "Jab Kisi Ko Dawat Di Jaye To Kya Dakhil Hone Ke Liye Ijazat Mange?",
  15: "Bacchon Ko Salam Karna Aur Unpar Shafaqat Ka Izhar",
  16: "Mardon Ka Auraton Ko Aur Auraton Ka Mardon Ko Salam Karna",
  17: "Jab Pucha Jaye 'Kaun Hai?' To Sirf 'Main' Kehna Napasandeedah Hai",
  18: "Salam Ka Jawab 'Alaikas-Salam' Keh Kar Dena",
  19: "Jab Koi Kahe Ke 'Falan Ne Tumhe Salam Bheja Hai'",
  20: "Aisi Majlis Ko Salam Karna Jahan Musalman Aur Ghair-Muslim Dono Hon",
  21: "Gunahgar Shakhs Se Toba Zahir Hone Tak Salam-Dua Band Rakhna",
  22: "Ahle Kitab (Zimmiyon) Ke Salam Ka Jawab Kaise Diya Jaye",
  23: "Musalmano Ki Hifazat Ke Liye Kisi Ke Khat Ko Dekhna",
  24: "Ahle Kitab Ko Khat Likhne Ka Shar'i Tareeqa",
  25: "Khat Mein Pehle Kiska Naam Likha Jaye",
  26: "Nabi (ﷺ) Ka Farman: 'Apne Sardar Ke Istaqbaal Ke Liye Khade Ho Jao!'",
  27: "Musafaha (Hath Milane) Ki Fazeelat Aur Aadaab",
  28: "Dono Hathon Se Musafaha Karna",
  29: "Muanqa (Gale Milna) Aur Subah Ka Haal Daryaft Karna",
  30: "Jab Kisi Ko Pukara Jaye To 'Labbaik Wa Sa'daik' Keh Kar Jawab Dena",
  31: "Kisi Ko Uski Baithak Se Utha Kar Khud Uski Jagah Na Baitha Jaye",
  32: "Majlis Mein Jagah Kushadah Karne Aur Ikram Ka Hukum",
  33: "Majlis Barkhast Karne Ke Liye Khade Hona",
  34: "Qurfusa (Ghutne Seene Se Laga Kar) Baithna",
  35: "Tek Laga Kar Baithne Ka Bayan",
  36: "Zaroorat Ya Maqsad Ke Liye Tezi Se Chalna",
  37: "Charpai Aur Takht Par Sonay Ka Bayan",
  38: "Mehmaan Ke Ahtaram Mein Gaao-Takiya Bikharna",
  39: "Namaz-e-Juma Ke Baad Qailoola (Dopehar Ka Aaraam) Karna",
  40: "Masjid Mein Qailoola Karna Aur Aaraam Farmānā",
  41: "Mehmaani Ke Dauran Qailoola Karna",
  42: "Jaisa Aasaan Ho Baithna",
  43: "Logon Ke Samne Sargoshi Karna Aur Raaz Ki Hifazat",
  44: "Peeth Ke Bal Letna Aur Ek Paon Doosre Par Rakhna",
  45: "Teesre Shakhs Ko Chhod Kar Do Log Aapas Mein Sargoshi Na Karein",
  46: "Raaz Ko Chupana Aur Amanat Ka Pas-o-Lihaz Rakhna",
  47: "Majlis Mein Teen Se Zyada Log Hon To Do Ka Sargoshi Karna",
  48: "Lambi Sargoshi Karna Aur Razdarna Guftagu",
  49: "Sote Waqt Ghar Mein Aag Jalti Hui Na Chhodi Jaye",
  50: "Raat Ke Waqt Ghar Ke Darwaze Band Karna Aur Bismillah Padhna",
  51: "Badi Umar Mein Khitna Aur Baghal Ke Baal Saaf Karna",
  52: "Har Woh Khel-Kood Batil Hai Jo Zikr-e-Ilahi Se Ghafil Kare",
  53: "Imarat-Saazi Aur Zaroorat Se Zyada Taamir Ke Mutalliq Bayan"
};

const updatedChapters = rawBook.chapters.map(c => {
  const hTitle = hinglishTitles[c.num] || c.title;
  return {
    ...c,
    hinglishTitle: hTitle
  };
});

fs.writeFileSync('scripts/b79-chapters-data.mjs', 'export const b79Chapters = ' + JSON.stringify(updatedChapters, null, 2) + ';\n', 'utf8');
console.log('Successfully wrote scripts/b79-chapters-data.mjs with ' + updatedChapters.length + ' chapters.');

