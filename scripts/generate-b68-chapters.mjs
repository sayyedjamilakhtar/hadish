// scripts/generate-b68-chapters.mjs
import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-68.json', 'utf8'));

const hinglishTitles = [
  "Auraton Ko Unki Iddat Ke Waqt Talaq Dena Aur Iddat Ka Shumar Karna", // 1
  "Haiz (Mahawari) Ki Haalat Mein Di Gayi Talaq Ka Shumar Hona", // 2
  "Aurat Ke Samne Barah-e-Raast Talaq Ke Alfaaz Bolna", // 3
  "Ek Saath Teen Talaq Dene Ka Sharai Hukm", // 4
  "Shohar Ka Apni Azwaaj Ko Ikhtiyar (Takhyeer) Dena", // 5
  "Shohar Ka Biwi Se Kehna Ke 'Maine Tujhe Chhoda' Ya 'Aazad Kiya'", // 6
  "Shohar Ka Apni Biwi Se Kehna Ke 'Tu Mujh Par Haraam Hai'", // 7
  "Jo Cheez Allah Ne Halal Ki Hai Usey Apne Par Haraam Na Karna", // 8
  "Nikah Se Pehle Koi Talaq Waqe Nahi Hoti", // 9
  "Zabardasti (Ikraah) Ke Tehat Biwi Ko 'Behen' Kehne Ka Hukm", // 10
  "Gusse, Zabardasti, Nashe Ya Deewangi Ki Haalat Mein Talaq (Ighlaq)", // 11
  "Khula Ka Bayan Aur Khula Ke Zariye Talaq Ka Tareeqa", // 12
  "Shiqaq (Miyaan Biwi Ke Darmiyan Ikhtilaaf Aur Sulh Ka Tareeqa)", // 13
  "Kaneez (Londi) Ko Bechna Talaq Shumaar Nahi Hota", // 14
  "Aazad Hone Par Kaneez Ko Ghulaam Shohar Se Alahdagi Ka Ikhtiyar", // 15
  "Hazrat Bareera Ke Shohar Ke Liye Nabi Kareem (ﷺ) Ki Sifarish", // 16
  "Talaq Aur Azdawaji Ahkaam Ka Ek Zaroori Baab", // 17
  "Mushrik Auraton Se Nikah Na Karna Jab Tak Woh Imaan Na Layein", // 18
  "Musalman Hone Wali Mushrik Auraton Ka Nikah Aur Unki Iddat", // 19
  "Ghair-Muslim Aurat Ka Islam Lana Jabke Shohar Zimmī Ya Harbi Ho", // 20
  "Ilaa (Chaar Maheene Biwi Se Door Rehne Ki Qasam) Ka Sharai Hukm", // 21
  "Gumshuda (Mafqood-ul-Khabar) Shakhs Ki Biwi Aur Maal Ka Hukm", // 22
  "Zihaar (Biwi Ko Maa Kehnay) Ke Kaffare Aur Ahkaam Ka Bayan", // 23
  "Talaq Aur Deegar Mamlaat Mein Ishaare Ka Aitebaar", // 24
  "Li'an (Miyaan Biwi Ka Ek Doosre Par Qasmon Ke Sath Laanat Bhejna)", // 25
  "Shohar Ka Paida Hone Wale Bache Ke Apne Hone Se Inkaar Karna", // 26
  "Li'an Karne Walo Se Qasam Lene Ka Hukm", // 27
  "Li'an Ki Qasmon Ki Ibtida Mard Ki Taraf Se Hona", // 28
  "Li'an Aur Uske Baad Hamesha Ke Liye Alahdagi (Talaq)", // 29
  "Masjid Ke Andar Li'an (Qasam-e-Laanat) Ka In'iqaad", // 30
  "Gawahi Ke Baghair Rajam Na Karne Ka Nabawi Farmaan", // 31
  "Li'an Ke Muqaddamay Mein Mahr Ka Sharai Hukm", // 32
  "Imam Ka Li'an Karne Walo Se Kehna Ke Tum Mein Se Ek Zaroor Jhoota Hai", // 33
  "Li'an Karne Wale Miyaan Biwi Ke Darmiyan Hamesha Ke Liye Tafreeq", // 34
  "Li'an Ke Baad Bache Ka Nasab Maa Ki Taraf Mansoob Hona", // 35
  "Imam Ki Dua: 'Aye Allah! Sachhai Ko Zaahir Farma De'", // 36
  "Teen Talaq Ke Baad Aurat Ka Doosre Shohar Se Dukhool Ke Baghair Pehle Ke Liye Halal Na Hona (Halala Ki Shart)", // 37
  "Umar-Raseeda (Aysa) Auraton Ki Iddat Ka Bayan", // 38
  "Haamila (Pregnant) Auraton Ki Iddat Bacha Jan-ne Tak Hai", // 39
  "Mutallaqa Auraton Ki Iddat Teen Haiz (Tuhr) Tak Hai", // 40
  "Hazrat Fatima bint Qais (رضي الله عنها) Ka Qissa Aur Sukna Wa Nafqa", // 41
  "Mutallaqa Aurat Ko Shohar Ke Ghar Mein Nuqsan Ka Andesha Ho Toh Rehaish Ka Hukm", // 42
  "Auraton Ke Liye Apne Reham Ke Hamal Ya Haiz Ko Chhupana Haraam Hai", // 43
  "Raja'ee Talaq Mein Shohar Ko Rujoo Karne Ka Poora Haq Hai", // 44
  "Haiz Ki Haalat Mein Di Gayi Talaq Ke Baad Rujoo Karna", // 45
  "Bewa Aurat Ka Chaar Maheene Das Din Sog (Ihdad) Manana", // 46
  "Sog (Ihdad) Ke Dauran Aurat Ke Liye Surma Lagane Ki Mumaana'at", // 47
  "Haiz Se Paak Hone Ke Baad Sog Wali Aurat Ka Qust (Khushboo) Lagana", // 48
  "Sog Manane Wali Aurat Ka Rangeen 'Asb Kapde Pehanne Ka Hukm", // 49
  "Shohar Ki Wafaat Par Aurat Ki Iddat Aur Qadeem Ahkaam Ki Mansookhi", // 50
  "Fahisha Aurat Ki Kamayi Ki Hurmat Aur Nikah-e-Fasid Ka Mahr", // 51
  "Dukhool (Rukhsati) Ke Baad Mutallaqa Ka Poora Mahr Lazim Hona", // 52
  "Baghair Mahr Muqarrar Kiye Talaq Paane Wali Ko Mut'ah (Tohfa) Dena" // 53
];

const b68Chapters = rawBook.chapters.map((c, i) => {
  return {
    num: c.num,
    title: c.title,
    arabicTitle: c.arabicTitle,
    hinglishTitle: hinglishTitles[i] || c.title
  };
});

fs.writeFileSync('scripts/b68-chapters-data.mjs', `// Book 68 Chapters Data: Divorce (Kitab at-Talaq)\nexport const b68Chapters = ${JSON.stringify(b68Chapters, null, 2)};\n`, 'utf8');
console.log('Successfully generated b68-chapters-data.mjs with', b68Chapters.length, 'chapters');

