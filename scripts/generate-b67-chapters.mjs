// scripts/generate-b67-chapters.mjs
import fs from 'fs';

const rawBook = JSON.parse(fs.readFileSync('data/bukhari/book-67.json', 'utf8'));

const hinglishTitles = [
  "Nikah Ki Targheeb Aur Iski Ahmiyat Ka Bayan", // 1
  "Jo Nikah Ki Isteta'at Rakhta Ho Usey Nikah Kar Lena Chahiye", // 2
  "Jo Nikah Ki Taaqat Na Rakhe Usey Roza Rakhne Ka Hukm", // 3
  "Kaseer Auraton Se Nikah Aur Ghar Basane Ka Bayan", // 4
  "Jisne Kisi Aurat Se Nikah Ki Niyyat Se Hijrat Ki Uska Hukm", // 5
  "Muflis Shakhs Ka Nikah Jiske Paas Quran Aur Islam Ka Ilm Ho", // 6
  "Muslaman Bhai Ka Apne Bhai Se Kehna Ke Meri Ek Biwi Pasand Kar Lo", // 7
  "Tajjarrud (Shadi Se Bachne) Aur Khassi Hone Ki Karahat", // 8
  "Kunwari (Bikrah) Auraton Se Nikah Ki Fazeelat", // 9
  "Bewa Aur Mutallaqa (Sayyibaat) Auraton Se Nikah Ka Bayan", // 10
  "Choti Umr Ki Ladki Ka Badi Umr Ke Mard Se Nikah Ka Bayan", // 11
  "Deen-daar Aurath Se Nikah Karne Ki Targheeb", // 12
  "Londi (Kaneez) Rakhna Aur Usey Aazad Karke Nikah Karna", // 13
  "Londi Ki Aazadi Ko Hi Uska Mahr Muqarrar Karna", // 14
  "Muflis Shakhs Ka Nikah Aur Allah Ka Apne Fazl Se Ghani Karna", // 15
  "Deen Aur Taqwa Mein Barabari (Kufu) Ka Bayan", // 16
  "Maal Mein Barabari Aur Ghareeb Mard Ka Ameer Aurat Se Nikah", // 17
  "Aurat Ke Baaz Mamlaat Mein Manhoosiat Se Bachne Ka Bayan", // 18
  "Aazad Aurat Ka Ghulaam Ke Nikaah Mein Hona", // 19
  "Ek Waqt Mein Chaar Se Ziyada Auraton Ko Nikah Mein Na Rakhna", // 20
  "Raza'i Maaon Ka Bayan Jinhone Doodh Pilaya Ho", // 21
  "Do Saal Ki Umr Ke Baad Raza'at Ka Hukum", // 22
  "Laban-ul-Fahl (Raza'i Baap Aur Chacha) Ke Ahkaam", // 23
  "Raza'at (Doodh Pilane) Par Aurat Ki Gawahi Ka Bayan", // 24
  "Nikah Mein Haraam Aur Halal Auraton Ka Tafseeli Bayan", // 25
  "Rabiba (Biwi Ki Agli Aulad) Se Nikah Ki Hurmat Ka Bayan", // 26
  "Do Behnon Ko Ek Hi Waqt Mein Nikah Mein Jama Karne Ki Hurmat", // 27
  "Aurat Aur Uski Phoopi Ya Khala Ko Ek Sath Nikah Mein Rakhna Haraam Hai", // 28
  "Zina Se Paida Hone Wali Ya Shuba Ki Aulad Ka Hukum", // 29
  "Shighar (Badle Ka Nikah Baghair Mahr) Ki Sakht Mumaana'at", // 30
  "Mut'ah (Muwaqqat Nikah) Ki Qatai Aur Abadi Hurmat Ka Bayan", // 31
  "Bibi Fatima Par Sautan Laane Ki Mumaana'at Aur Qarabt-e-Nabawi Ka Ehtiram", // 32
  "Mushrik Auraton Se Nikah Ki Hurmat Ka Bayan", // 33
  "Ehl-e-Kitab Auraton Aur Musalman Mard Ka Nikah", // 34
  "Jahiliyat Ke Daur Ke Mukhtalif Andaaz Ke Nikah Ka Bayan", // 35
  "Nikah Ka Paighaam (Mangni) Bhejne Ka Bayan", // 36
  "Aurat Ka Apne Aap Ko Kisi Nek Mard Ke Liye Pesh Karna", // 37
  "Nikah Se Pehle Mangetar Aurat Ko Dekhne Ka Jawaz", // 38
  "Kisi Bhai Ke Paighaam-e-Nikah Par Apna Paighaam Na Bhejna", // 39
  "Baghair Wali Ke Nikah Ka Hukum Aur Wali Ki Ahmiyat", // 40
  "Hukmaran (Sultan) Uska Wali Hai Jiska Koi Wali Na Ho", // 41
  "Kunwari Aur Bewa Aurat Ki Raza-mandi Aur Ijazat Ka Bayan", // 42
  "Aurat Ki Na-pasandagi Aur Zabardasti Ka Nikah Baatil Hai", // 43
  "Yateem Ladki Ka Nikah Aur Uske Mahr Ki Hifazat", // 44
  "Ijaab-o-Qubool Aur Mahr Par Nikah Ka Munaqqad Hona", // 45
  "Mahr Ki Shart Aur Iski Pabandi Ka Bayan", // 46
  "Aurat Ka Shohar Ko Apna Mahr Hiba (Muaf) Kar Dena", // 47
  "Lohe Ki Angoothi Ya Choti Cheez Ko Mahr Banana", // 48
  "Mahr Ke Taur Par Quran Majeed Ki Taleem Dena", // 49
  "Mahr-e-Mithl Aur Mahr Muqarrar Na Hone Ka Hukum", // 50
  "Nikah Mein Jaiz Sharaait Ko Poora Karna Sab Se Zaroori Hai", // 51
  "Aurat Ka Apni Saut Ki Talaq Ka Mutaliba Karne Ki Mumaana'at", // 52
  "Shart-e-Fasid Ka Nikah Par Asar", // 53
  "Nikah Ke Moqe Par Daf Bajana Aur Sharai Geet Gana", // 54
  "Nikah Ka Ailaan Karna Aur Logon Ko Khabar Dena", // 55
  "Dulha Ko Mubarakbaad Dena Aur Barkat Ki Dua Karna", // 56
  "Dulhan Ka Singhar Karna Aur Shohar Ke Samne Pesh Karna", // 57
  "Dulhan Ko Shohar Ke Ghar Rukhsat Karne Ka Bayan", // 58
  "Dulha Ka Dulhan Ke Paas Pehli Baar Dakhil Hona", // 59
  "Shab-e-Zifaf (Suhag Raat) Mein Do Rakat Namaz Aur Dua", // 60
  "Safar Ke Dauran Rukhsati Aur Zifaf Ka Jawaz", // 61
  "Din Ke Waqt Baghair Dhol-Dhamakke Ke Sadgi Se Rukhsati", // 62
  "Ghar Ka Saamaan, Parde Aur Auraton Ke Bistar Ka Bayan", // 63
  "Auratein Jo Dulhan Ko Sajati Hain Aur Barkat Ki Dua Deti Hain", // 64
  "Dulha Aur Dulhan Ko Tohfe-Tahaif Dena", // 65
  "Dulhan Ke Liye Kapde Aur Zewaraat Mangna (Aariatan Lena)", // 66
  "Sohbat (Hambastari) Ke Waqt Ki Masnoon Dua", // 67
  "Daawat-e-Waleema Ka Masnoon Aur Mustahab Hona", // 68
  "Waleema Karna Chahe Ek Bakri Hi Kyu Na Ho", // 69
  "Baaz Biwiyon Ke Nikah Par Doosri Biwiyon Se Bada Waleema Karna", // 70
  "Ek Bakri Se Bhi Kam Cheez (Haisiyat Ke Mutabiq) Ka Waleema", // 71
  "Daawat-e-Waleema Ko Qubool Karne Ka Hukm", // 72
  "Bila-Uzr Waleema Ki Daawat Radd Karne Wale Par Waeed", // 73
  "Paye (Kura'a) Ki Sadah Dawat Bhi Qubool Karna", // 74
  "Shadi Aur Doosri Jaiz Daawaton Mein Shareek Hona", // 75
  "Shadi Ki Mehfil Mein Auraton Aur Bachon Ki Shirkat", // 76
  "Daawat Mein Munkar (Ghalat Shai) Dekh Kar Wapas Laut Aana", // 77
  "Dulhan Ka Khud Mehmanon Ki Khidmat Karna (Parde Ke Sath)", // 78
  "Shadi Ke Waleema Mein Naqee' Aur Sharbat Pilana", // 79
  "Auraton Ke Sath Husn-e-Sulook Aur Narmi Ka Bartao", // 80
  "Auraton Ke Sath Khair-khwahi Aur Nasihat Ki Wasiyat", // 81
  "Apne Aap Ko Aur Apne Ghar Walo Ko Jahannam Ki Aag Se Bachao", // 82
  "Ahl-o-Ayaal Ke Sath Behtareen Muashirat Aur Husn-e-Khulq", // 83
  "Baap Ka Apni Beti Ko Shohar Ki Itaat Aur Khidmat Ki Nasihat", // 84
  "Shohar Ki Ijazat Ke Baghair Aurat Ka Nafl Roza Na Rakhna", // 85
  "Aurat Ka Shohar Ke Bistar Se Naraz Hokar Alag Sona Aur Farishton Ki Laanat", // 86
  "Shohar Ki Ijazat Ke Baghair Kisi Ko Ghar Mein Dakhil Na Hone Dena" // 87
];

const b67Chapters = rawBook.chapters.map((c, i) => {
  return {
    num: c.num,
    title: c.title,
    arabicTitle: c.arabicTitle,
    hinglishTitle: hinglishTitles[i] || c.title
  };
});

fs.writeFileSync('scripts/b67-chapters-data.mjs', `// Book 67 Chapters Data: Wedlock, Marriage (Kitab an-Nikah)\nexport const b67Chapters = ${JSON.stringify(b67Chapters, null, 2)};\n`, 'utf8');
console.log('Successfully generated b67-chapters-data.mjs with', b67Chapters.length, 'chapters');

